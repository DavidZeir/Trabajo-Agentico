import { spawn, spawnSync } from 'node:child_process'; // Plantilla del Verificador para sitios web estáticos. Copia este archivo a Programas/verificador.mjs y ajusta las constantes de arriba si tu proyecto usa otras carpetas.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { IniciarServidor, ResolverArchivoSitio } from './iniciar.mjs';


const CarpetaProyecto = fileURLToPath(new URL('../', import.meta.url));
const CarpetaSitio = 'sitio'; // Reemplaza por la carpeta donde viven los archivos del sitio, como 'public'.
const PáginasPrincipales = ['index.html']; // Páginas HTML que deben existir, no estar vacías y responder 200 en modo completo.
const CarpetaPruebas = 'pruebas'; // Carpeta opcional con archivos *.test.mjs, *.test.js o *.test.cjs para node --test.
const SufijosPruebas = ['.test.mjs', '.test.js', '.test.cjs'];
const CarpetasPruebasCompletas = new Set(['pesadas', 'interfaz']); // Subcarpetas dentro de pruebas/ que solo corren en modo completo.
const LímitePruebasLigerasMs = 5000; // Techo de referencia para las pruebas ligeras. Si se supera, se imprime un aviso sin fallar.


async function EjecutarVerificador() {

	const modo = process.argv.slice(2).join(' '); // Las palabras que llegan después de npm run verificador, juntas, para rechazar argumentos sobrantes.
	if (modo !== 'ligero' && modo !== 'completo') // Sin la palabra de su modo, el Verificador se detiene en vez de escoger uno por su cuenta.
		Fallar(`El Verificador necesita la palabra de su modo${modo ? `, y no conoce '${modo}'` : ''}. Se corre con npm run verificador ligero, o con npm run verificador completo.`);
	const completo = modo === 'completo';
	const raízSitio = path.join(CarpetaProyecto, CarpetaSitio);
	if (!statSync(raízSitio, { throwIfNoEntry: false })?.isDirectory())
		Fallar(`No existe la carpeta del sitio: ${CarpetaSitio}.`);
	RevisarPáginasPrincipales(raízSitio);
	const enlacesPorPágina = RevisarEnlacesLocales(raízSitio);
	RevisarSintaxisJs(raízSitio);
	RevisarSintaxisCss(raízSitio);
	if (!completo) {
		await CorrerPruebas(false, null);
	} else {

		const { servidor, url } = await IniciarServidor({ carpetaSitio: raízSitio }); // Arranca en el puerto derivado de la copia y toma el siguiente libre si está ocupado.
		try {
			await ComprobarPáginasYRecursosEnServidor(url, enlacesPorPágina);
			await CorrerPruebas(true, url);
		} finally {
			servidor.closeAllConnections?.(); // Cierra conexiones keep-alive pendientes para que el servidor termine al instante.
			await new Promise(resolver => servidor.close(resolver));
		}

	}
	console.log(`\nEl Verificador ${modo} pasó.`);

}


function RevisarPáginasPrincipales(raízSitio) {

	console.log('\n> Revisión de páginas principales');
	const errores = [];
	for (const página of PáginasPrincipales) {

		const ruta = path.join(raízSitio, página);
		if (!statSync(ruta, { throwIfNoEntry: false })?.isFile())
			errores.push(`Falta ${CarpetaSitio}/${página}.`);
		else if (readFileSync(ruta, 'utf8').trim() === '')
			errores.push(`${CarpetaSitio}/${página} está vacío.`);

	}
	if (errores.length > 0) Fallar(`El Verificador falló en las páginas principales:\n${errores.map(e => `  - ${e}`).join('\n')}`);

}


function RevisarEnlacesLocales(raízSitio) { // Revisa que los href y src locales de cada HTML apunten a archivos servibles dentro del sitio y devuelve las rutas URL de cada página.

	console.log('\n> Revisión de rutas locales en HTML');
	const archivosHtml = ListarArchivos(raízSitio, ['.html']);
	const enlacesPorPágina = new Map();
	const errores = [];
	for (const archivo of archivosHtml) {

		const relativaSitio = path.relative(raízSitio, archivo).replaceAll('\\', '/');
		const baseUrl = `http://127.0.0.1/${relativaSitio}`;
		const sinBloques = readFileSync(archivo, 'utf8')
			.replace(/<!--[\s\S]*?-->/g, '')
			.replace(/<(?:script|style)\b[^>]*>[\s\S]*?<\/(?:script|style)>/gi, ''); // Ignora comentarios HTML y el contenido interno de script y style.
		const rutasLocales = new Set();
		for (const [etiqueta] of sinBloques.matchAll(/<[a-z](?:[^>"']|"[^"]*"|'[^']*')*>/gi)) { // Solo lee atributos reales dentro de etiquetas de apertura, respetando comillas y omitiendo texto libre o data-href.

			for (const coincidencia of etiqueta.matchAll(/\s(?:href|src)\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s"'=<>`]+))/gi)) {

				const destinoBruto = (coincidencia[1] ?? coincidencia[2] ?? coincidencia[3] ?? '').trim();
				if (EsDestinoExternoOAncla(destinoBruto)) continue;
				const sinConsulta = destinoBruto.split(/[?#]/)[0];
				if (sinConsulta === '') continue;
				const rutaUrl = new URL(sinConsulta, baseUrl).pathname; // Resuelve rutas relativas y absolutas igual que un navegador.
				const resultado = ResolverArchivoSitio(raízSitio, rutaUrl);
				if (resultado.estado !== 'archivo')
					errores.push(`${CarpetaSitio}/${relativaSitio} apunta a '${destinoBruto}', que no corresponde a un archivo servible.`);
				else
					rutasLocales.add(rutaUrl);

			}

		}
		enlacesPorPágina.set(relativaSitio, [...rutasLocales]);

	}
	if (errores.length > 0) Fallar(`El Verificador encontró rutas locales rotas:\n${errores.map(e => `  - ${e}`).join('\n')}`);
	return enlacesPorPágina;

}


function EsDestinoExternoOAncla(destino) {
	return destino === '' || destino.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(destino) || destino.startsWith('//');
}


function RevisarSintaxisJs(raízSitio) { // Comprueba con node --check que ningún archivo .js o .mjs del sitio tenga errores de sintaxis.

	const archivosJs = ListarArchivos(raízSitio, ['.js', '.mjs']);
	if (archivosJs.length === 0) return;
	console.log('\n> Revisión de sintaxis JavaScript');
	for (const archivo of archivosJs) {

		const resultado = spawnSync(process.execPath, ['--check', archivo], { cwd: CarpetaProyecto, stdio: 'inherit' });
		if (resultado.status !== 0)
			Fallar(`El Verificador encontró un error de sintaxis en ${path.relative(CarpetaProyecto, archivo).replaceAll('\\', '/')}.`);

	}

}


function RevisarSintaxisCss(raízSitio) { // Revisa errores estructurales básicos en cada hoja CSS: comentarios sin cerrar y llaves sin balancear, respetando cadenas entre comillas.

	const archivosCss = ListarArchivos(raízSitio, ['.css']);
	if (archivosCss.length === 0) return;
	console.log('\n> Revisión de sintaxis CSS');
	const errores = [];
	for (const archivo of archivosCss) {

		const rutaRelativa = path.relative(CarpetaProyecto, archivo).replaceAll('\\', '/');
		const problema = ComprobarEstructuraCss(readFileSync(archivo, 'utf8'));
		if (problema) errores.push(`${rutaRelativa} ${problema}`);

	}
	if (errores.length > 0) Fallar(`El Verificador encontró errores en el CSS:\n${errores.map(e => `  - ${e}`).join('\n')}`);

}


function ComprobarEstructuraCss(texto) { // Recorre el CSS distinguiendo cadenas, escapes y comentarios para comprobar el balanceo de {}, () y [].

	const cierres = { '{': '}', '(': ')', '[': ']' };
	const aperturasCerrables = new Set(Object.values(cierres));
	let comilla = '';
	let enComentario = false;
	const pila = [];
	for (let i = 0; i < texto.length; i++) {

		const actual = texto[i];
		const siguiente = texto[i + 1];
		if (enComentario) {
			if (actual === '*' && siguiente === '/') { enComentario = false; i++; }
		} else if (comilla !== '') {
			if (actual === '\\') i++;
			else if (actual === comilla) comilla = '';
		} else if (actual === '/' && siguiente === '*') {
			enComentario = true;
			i++;
		} else if (actual === '"' || actual === "'") {
			comilla = actual;
		} else if (cierres[actual]) {
			pila.push(cierres[actual]);
		} else if (aperturasCerrables.has(actual)) {
			if (pila.pop() !== actual) return 'tiene llaves, paréntesis o corchetes sin balancear.';
		}

	}
	if (enComentario) return 'tiene un comentario sin cerrar.';
	if (pila.length > 0) return 'tiene llaves, paréntesis o corchetes sin balancear.';
	return null;

}


async function ComprobarPáginasYRecursosEnServidor(urlBase, enlacesPorPágina) { // Comprueba por HTTP real que cada página principal y los recursos locales que referencia respondan 200.

	console.log('\n> Comprobación HTTP de páginas y recursos principales');
	const errores = [];
	const comprobados = new Set();
	for (const página of PáginasPrincipales) {

		const normalizada = página.replaceAll('\\', '/');
		const rutaPágina = normalizada === 'index.html' ? '/' : `/${normalizada}`;
		const respuesta = await fetch(`${urlBase}${rutaPágina}`);
		await respuesta.body?.cancel();
		if (respuesta.status !== 200) errores.push(`${rutaPágina} respondió con estado ${respuesta.status}.`);
		for (const recurso of enlacesPorPágina.get(normalizada) ?? []) {

			if (comprobados.has(recurso)) continue;
			comprobados.add(recurso);
			const respuestaRecurso = await fetch(`${urlBase}${recurso}`);
			await respuestaRecurso.body?.cancel();
			if (respuestaRecurso.status !== 200)
				errores.push(`${recurso} (referenciado desde ${CarpetaSitio}/${normalizada}) respondió con estado ${respuestaRecurso.status}.`);

		}

	}
	if (errores.length > 0) Fallar(`El Verificador falló en la comprobación HTTP:\n${errores.map(e => `  - ${e}`).join('\n')}`);

}


async function CorrerPruebas(completo, urlSitio) { // Corre las pruebas de Node en pruebas/ si existen. Usa spawn asíncrono para que el servidor HTTP de este proceso siga respondiendo en modo completo.

	const raízPruebas = path.join(CarpetaProyecto, CarpetaPruebas);
	if (!existsSync(raízPruebas)) return;
	const todos = ListarArchivos(raízPruebas, SufijosPruebas);
	if (todos.length === 0) {
		const scriptsEnPruebas = ListarArchivos(raízPruebas, ['.mjs', '.js', '.cjs']);
		if (scriptsEnPruebas.length > 0)
			Fallar(`La carpeta ${CarpetaPruebas}/ tiene archivos de JavaScript, pero ninguno termina en ${SufijosPruebas.join(', ')}.`);
		return;
	}
	const seleccionados = completo ? todos : todos.filter(archivo => {
		const segmentos = path.relative(raízPruebas, archivo).split(path.sep);
		return !segmentos.some(segmento => CarpetasPruebasCompletas.has(segmento));
	});
	if (seleccionados.length === 0) return;
	console.log(`\n> Pruebas (${completo ? 'completas' : 'ligeras'})`);
	const argumentos = ['--test'];
	if (!completo) argumentos.push('--test-skip-pattern=^Error arreglado:'); // En modo ligero se saltan las pruebas de errores ya arreglados.
	argumentos.push(...seleccionados);
	const inicio = Date.now();
	const entorno = urlSitio ? { ...process.env, URL_SITIO: urlSitio } : process.env; // Expone la URL temporal del servidor a las pruebas de aceptación en modo completo.
	const código = await new Promise((resolver, rechazar) => {
		const proceso = spawn(process.execPath, argumentos, { cwd: CarpetaProyecto, env: entorno, stdio: 'inherit' });
		proceso.once('error', rechazar);
		proceso.once('close', estado => resolver(estado ?? 1));
	});
	if (código !== 0) Fallar('El Verificador falló en las pruebas.');
	const duraciónMs = Date.now() - inicio;
	if (!completo && duraciónMs > LímitePruebasLigerasMs) {
		const segundos = (Math.ceil(duraciónMs / 10) / 100).toFixed(2).replace('.', ',');
		console.warn(`\nAviso: Las pruebas ligeras tardaron ${segundos} s y superan el límite de ${LímitePruebasLigerasMs / 1000} s. Considera correr /limpiar-pruebas o mover las más lentas a ${CarpetaPruebas}/pesadas/.`);
	}

}


function ListarArchivos(carpeta, sufijos) {

	const encontrados = [];
	for (const entrada of readdirSync(carpeta, { withFileTypes: true })) {

		const completa = path.join(carpeta, entrada.name);
		if (entrada.isDirectory()) encontrados.push(...ListarArchivos(completa, sufijos));
		else if (entrada.isFile() && sufijos.some(sufijo => entrada.name.endsWith(sufijo))) encontrados.push(completa);

	}
	return encontrados;

}


function Fallar(mensaje) {
	console.error(`\n${mensaje}`);
	process.exit(1);
}


EjecutarVerificador().catch(error => Fallar(`Error inesperado en el Verificador: ${error.message}`));
