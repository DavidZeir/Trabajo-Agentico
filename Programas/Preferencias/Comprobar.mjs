import fs from 'node:fs'; // Comprueba las preferencias del Director contra sus reglas y Modelos.json. Sin bandera lee ~/.trabajo-agentico/Preferencias.json (modo paquete de habilidades), con --integrado lee Locales/Preferencias.json y con --archivo prueba otra copia. Si algo está mal, sale con el código 1. Si la sesión no coincide con lo pedido, sale con el código 2.
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';


const Carpeta = path.dirname(fileURLToPath(import.meta.url)); // Programas/Preferencias, la carpeta de este archivo y de Modelos.json.
const Raíz = path.resolve(Carpeta, '..', '..'); // La carpeta de Trabajo Agéntico, dos niveles arriba de Programas/Preferencias.
const Programas = LeerJson(path.join(Carpeta, 'Modelos.json'), 'Modelos.json tiene problemas:'); // Lo que Trabajo Agéntico acepta de cada programa, según Modelos.json: sus familias, como opus o sol, cada una con el nombre exacto de su versión de hoy, y sus niveles de razonamiento, sacados de la ayuda de Claude y de la configuración de Codex, menos ultra, que reparte el trabajo entre varios agentes y gasta mucho más tiempo y cupo. Las preferencias dicen la familia y no el nombre exacto, que cambia con cada versión, para que al salir una nueva se cambie solo Modelos.json, una vez para todos los Directores.
const Papeles = ['Líder', 'Implementador', 'RevisorEtapa', 'RevisorPrincipal']; // Los papeles de cada programa.
const PapelesConPrograma = ['RevisorEtapa', 'RevisorPrincipal']; // Los revisores dicen además de qué programa son, porque se llaman por la terminal y pueden ser de cualquiera: si son del mismo programa de su sección, no hay revisor externo. El Líder es la sesión y el Implementador es un agente suyo, así que son del programa de su sección.
const Paradas = ['RevisarPruebas', 'AprobarPlan', 'RevisarCadaEtapa', 'AprobarAntesDeSubir']; // Las paradas del Director en el flujo. Todas se pueden apagar, salvo la de antes de subir.
const VueltasMáximas = ['RevisorPlan', 'RevisorPruebas', 'RevisorEtapa', 'RevisorPuerta', 'RevisorFinal', 'RevisarYCorregir']; // Los revisores con vueltas máximas: cuántas veces vuelve a revisar cada uno mientras siga encontrando algo bloqueante. El Revisor de Etapa es el mismo en un paso y en un cambio, y RevisarYCorregir es el techo de la habilidad del mismo nombre.
const Argumentos = LeerArgumentos(process.argv.slice(2));
const RutaPreferencias = Argumentos.archivo ??
	(Argumentos.integrado ? path.join(Raíz, 'Locales', 'Preferencias.json') : path.join(os.homedir(), '.trabajo-agentico', 'Preferencias.json')); // Por defecto lee ~/.trabajo-agentico/Preferencias.json (paquete de habilidades). --integrado lee Locales/Preferencias.json y --archivo sirve para probar otra copia.
const Errores = []; // Todo lo que está mal, para decirlo de una vez y no de a uno por corrida.

const MensajeSiFaltanPreferencias = Argumentos.archivo !== undefined
	? `No existe ${RutaPreferencias}. Comprueba la ruta pasada con --archivo o crea esa copia de prueba.`
	: `No existe ${RutaPreferencias}. ${Argumentos.integrado ? 'Créalo copiando la plantilla de Plantillas/ que aplica a tus suscripciones, como dice Configuración.md.' : 'Activa /trabajo-agentico (o $trabajo-agentico:trabajo-agentico / /skills en Codex) para crearlo de forma guiada desde las plantillas del paquete.'}`;
const Preferencias = LeerJson(RutaPreferencias, 'Las preferencias tienen problemas:', MensajeSiFaltanPreferencias); // Lee directo sin existsSync previo para distinguir ENOENT (archivo ausente) de EACCES/EPERM (sin permiso en la carpeta o archivo).
if (ComprobarClaves(Preferencias, ['Modelos', 'Paradas', 'VueltasMáximas', 'PruebasGemelas', 'LíneasParaEtapaPropia',
	'SugerirMcpDiseño', 'ConocimientosDirector'], 'el archivo')) {

	ComprobarModelos(Preferencias.Modelos);
	ComprobarParadas(Preferencias.Paradas);
	ComprobarVueltasMáximas(Preferencias.VueltasMáximas);
	if ('PruebasGemelas' in Preferencias && typeof Preferencias.PruebasGemelas !== 'boolean') Errores.push( // Las gemelas se hacen o no, como una parada se enciende o se apaga. Si falta la clave, ya lo dijo ComprobarClaves.
		'En PruebasGemelas tiene que haber true, para que el Líder las haga después de cada etapa, o false, para no hacerlas.');
	if ('LíneasParaEtapaPropia' in Preferencias) ComprobarLíneasParaEtapaPropia(Preferencias.LíneasParaEtapaPropia); // Si falta la clave, ya lo dijo ComprobarClaves.
	if ('SugerirMcpDiseño' in Preferencias && typeof Preferencias.SugerirMcpDiseño !== 'boolean') Errores.push( // Se sugiere o no, como una parada se enciende o se apaga. El Director la apaga al decir que no, para que no se le vuelva a preguntar en este computador. Si falta la clave, ya lo dijo ComprobarClaves.
		'En SugerirMcpDiseño tiene que haber true, para que las habilidades de diseño sugieran conectar sus MCP gratis si faltan, o false, para no sugerirlo.');
	if ('ConocimientosDirector' in Preferencias) ComprobarConocimientosDirector(Preferencias.ConocimientosDirector); // Si falta la clave, ya lo dijo ComprobarClaves.

}
if (Errores.length > 0) Detener('Las preferencias tienen problemas:', Errores, 1);
if (Argumentos.modelo !== undefined) ComprobarSesión(Argumentos.modelo, Argumentos.razonamiento);
if (Argumentos.programa !== undefined) ComprobarProgramaDeSesión(Argumentos.programa);
console.log(Resumen());


function LeerArgumentos(argumentos) { // Lee --integrado (sin valor) y --archivo, --modelo, --razonamiento y --programa (cada uno seguido de su valor). --modelo puede ir con o sin --razonamiento, --programa no se mezcla con ellos y --integrado no se mezcla con --archivo.

	const leídos = { integrado: false };
	for (let i = 0; i < argumentos.length; i++) {

		if (argumentos[i] === '--integrado') {
			leídos.integrado = true;
		} else {

			const nombre = argumentos[i].startsWith('--') ? argumentos[i].slice(2) : null; // Sin los dos guiones, o null si no los tiene.
			const valor = argumentos[++i];
			if (!['archivo', 'modelo', 'razonamiento', 'programa'].includes(nombre) || valor === undefined) Detener('No entendí cómo me llamaron:',
				[`${argumentos[i - 1]} no se conoce o le falta su valor. Se usa con --modelo (y opcionalmente --razonamiento) o solo --programa, opcionalmente --integrado, y si se prueba otra copia, --archivo.`], 1);
			leídos[nombre] = valor;

		}

	}
	if (leídos.integrado && leídos.archivo !== undefined) Detener('No entendí cómo me llamaron:',
		['No mezcles --integrado con --archivo: cada uno elige un archivo de preferencias distinto.'], 1);
	if (leídos.razonamiento !== undefined && leídos.modelo === undefined) Detener('No entendí cómo me llamaron:',
		['--razonamiento requiere --modelo: no se puede comprobar el razonamiento sin saber el modelo de la sesión.'], 1);
	if (leídos.programa !== undefined && leídos.modelo !== undefined) Detener('No entendí cómo me llamaron:',
		['No mezcles --programa con --modelo ni --razonamiento: usa --modelo cuando conoces el modelo, o solo --programa cuando tu herramienta no lo expone.'], 1);
	return leídos;

}


function LeerJson(ruta, título, mensajeSiFalta = null) { // Lee el archivo como JSON, sea Modelos.json o las preferencias. Distingue archivo ausente (ENOENT) de falta de permisos de lectura (EACCES/EPERM) y de un JSON inválido.

	let texto;
	try {
		texto = fs.readFileSync(ruta, 'utf8');
	} catch (error) {

		if (error.code === 'ENOENT' && mensajeSiFalta !== null) Detener('Faltan las preferencias:', [mensajeSiFalta], 1);
		const motivo = error.code === 'EACCES' || error.code === 'EPERM'
			? `No hay permisos para leer ${ruta} (${error.code}).`
			: `No se pudo leer ${ruta}: ${error.message}`;
		Detener(título, [motivo], 1);

	}
	try {
		return JSON.parse(texto);
	} catch (error) {
		Detener(título, [`${ruta} no es un JSON válido: ${error.message}`], 1);
	}

}


function ComprobarClaves(valor, claves, dónde) { // Comprueba que el valor sea un objeto con justo esas claves: las que faltan y las que sobran son errores. Devuelve si es un objeto, para seguir comprobando adentro.

	const esObjeto = typeof valor === 'object' && valor !== null && !Array.isArray(valor);
	if (!esObjeto) {
		Errores.push(`En ${dónde} tiene que haber un objeto con ${claves.join(', ')}.`);
	} else {

		const faltan = claves.filter(clave => !(clave in valor));
		const sobran = Object.keys(valor).filter(clave => !claves.includes(clave));
		if (faltan.length > 0) Errores.push(`En ${dónde} falta ${faltan.join(', ')}.`);
		if (sobran.length > 0) Errores.push(`En ${dónde} sobra ${sobran.join(', ')}, porque solo puede tener ${claves.join(', ')}.`);

	}
	return esObjeto;

}


function ComprobarModelos(modelos) { // Comprueba la sección de cada programa: sus cuatro papeles, cada uno con una familia de su programa y un razonamiento que ese programa acepte.

	const esObjeto = typeof modelos === 'object' && modelos !== null && !Array.isArray(modelos);
	const programas = esObjeto ? Object.keys(modelos) : [];
	const nombres = Object.keys(Programas);
	if (programas.length === 0) Errores.push(
		`En Modelos tiene que haber al menos una sección, de ${UnirLista(nombres, 'o')}.`);
	for (const programa of programas) {

		if (!Object.hasOwn(Programas, programa)) {
			Errores.push(
				`En Modelos sobra ${programa}, porque solo puede haber secciones de ${UnirLista(nombres, 'y')}.`);
		} else if (ComprobarClaves(modelos[programa], Papeles, `Modelos.${programa}`)) {
			for (const papel of Papeles.filter(p => p in modelos[programa])) ComprobarPapel(programa, papel, modelos[programa][papel]);
		}

	}

}


function ComprobarPapel(programa, papel, valor) { // Comprueba un papel. Los revisores dicen de qué programa son, y los demás son del programa de su sección, porque los corre la misma sesión.

	const dónde = `Modelos.${programa}.${papel}`;
	const conPrograma = PapelesConPrograma.includes(papel);
	const claves = conPrograma ? ['Programa', 'Modelo', 'Razonamiento'] : ['Modelo', 'Razonamiento'];
	if (ComprobarClaves(valor, claves, dónde)) {

		const delPrograma = conPrograma ? valor.Programa : programa;
		if (typeof delPrograma !== 'string' || !Object.hasOwn(Programas, delPrograma)) { // Sin el tipo, una lista como ['Claude'] pasaría, porque se vuelve texto al buscarla, y sin hasOwn también pasaría un nombre heredado, como toString.
			Errores.push( // El valor va con JSON.stringify para que se vea como está en el archivo: una lista con sus corchetes, como ['Claude'], y un texto con sus comillas y sus espacios.
				`En ${dónde}, el programa ${JSON.stringify(delPrograma)} no se conoce, porque tiene que ser ${UnirLista(Object.keys(Programas), 'o')}.`);
		} else {
			ComprobarModelo(delPrograma, valor.Modelo, valor.Razonamiento, dónde);
		}

	}

}


function ComprobarModelo(programa, familia, razonamiento, dónde) { // Comprueba que la familia sea una de las del programa en Modelos.json y que ese razonamiento sea de los que Trabajo Agéntico acepta en el programa o en esa familia si tiene su propia lista.

	const { Familias: familias, Razonamientos: razonamientosGenerales, RazonamientosPorFamilia: porFamilia } = Programas[programa];
	const familiaVálida = typeof familia === 'string' && Object.hasOwn(familias, familia);
	if (!familiaVálida) Errores.push( // Sin el tipo, una lista como ['opus'] pasaría, porque se vuelve texto al buscarla, y sin hasOwn también pasaría un nombre heredado, como toString. Los valores van con JSON.stringify, como en ComprobarPapel, para que se vea un espacio de más o una lista donde va un texto.
		`En ${dónde}, el modelo ${JSON.stringify(familia)} no es una familia de ${programa}: tiene que ser ${Object.keys(familias).join(', ')}, y su nombre exacto lo pone Programas/Preferencias/Modelos.json.`);
	const razonamientos = familiaVálida && porFamilia && Object.hasOwn(porFamilia, familia) ? porFamilia[familia] : razonamientosGenerales;
	if (!razonamientos.includes(razonamiento)) Errores.push(
		`En ${dónde}, el razonamiento ${JSON.stringify(razonamiento)} no es válido para ${familiaVálida ? `${programa} (${familia})` : programa}: tiene que ser ${razonamientos.join(', ')}.`);

}


function ComprobarParadas(paradas) { // Comprueba que estén las cuatro paradas, activadas o desactivadas, y que la de antes de subir esté activada.

	if (ComprobarClaves(paradas, Paradas, 'Paradas')) {

		for (const parada of Paradas.filter(p => p in paradas && typeof paradas[p] !== 'boolean')) Errores.push(
			`En Paradas.${parada} tiene que haber true, para encenderla, o false, para apagarla.`);
		if (paradas.AprobarAntesDeSubir === false) Errores.push(
			'La parada de antes de subir, Paradas.AprobarAntesDeSubir, está desactivada, y Trabajo Agéntico no la deja apagar: nada se sube a GitHub sin la aprobación del Director, porque es uno de sus pilares. Si de verdad la quieres apagar, tienes que cambiar este programa, Programas/Preferencias/Comprobar.mjs.');

	}

}


function ComprobarVueltasMáximas(vueltas) { // Comprueba que estén las vueltas máximas de los cinco revisores y de revisar-y-corregir, cada una un número entero de 1 en adelante, para que ninguna revisión se apague sin querer con un 0.

	if (ComprobarClaves(vueltas, VueltasMáximas, 'VueltasMáximas')) {

		const revisoresInválidos = VueltasMáximas.filter(r => r in vueltas && !(Number.isInteger(vueltas[r]) && vueltas[r] >= 1)); // Los que tienen algo que no es un número entero de 1 en adelante, como 0, 2.5, '3' o true.
		for (const revisor of revisoresInválidos) Errores.push(
			`En VueltasMáximas.${revisor} tiene que haber un número entero de 1 en adelante, que son las vueltas que puede dar como máximo, y hay ${JSON.stringify(vueltas[revisor])}.`);

	}

}


function ComprobarLíneasParaEtapaPropia(líneas) { // Comprueba que las líneas desde las que una pieza de un paso va en su propia etapa sean un número entero de 1 en adelante, como las vueltas máximas, porque con un 0 cada pieza iría en su propia etapa.
	if (!(Number.isInteger(líneas) && líneas >= 1)) Errores.push( // Lo que no es un número entero de 1 en adelante, como 0, 250.5, '300' o true.
		`En LíneasParaEtapaPropia tiene que haber un número entero de 1 en adelante, que son las líneas desde las que una pieza de un paso va en su propia etapa, y hay ${JSON.stringify(líneas)}.`);
}


function ComprobarConocimientosDirector(conocimientos) { // Comprueba que las áreas que domina el Director sean una lista abierta de textos en una sola línea, sin espacios sobrantes ni duplicados, donde [] significa 'ninguna'.

	if (!Array.isArray(conocimientos)) {

		Errores.push(
			`En ConocimientosDirector tiene que haber una lista de textos con las áreas que domina el Director, como ["software"], o [] si no domina ninguna, y hay ${JSON.stringify(conocimientos)}.`);
		return;

	}
	const vistas = new Set(); // Las áreas ya vistas normalizadas y en minúsculas, para atrapar duplicados aunque cambien mayúsculas o tildes compuestas.
	for (const área of conocimientos) {

		if (typeof área !== 'string' || área.trim() === '' || área !== área.trim() || /(?! )\s|\p{Cc}| {2,}/u.test(área)) { // Rechaza vacíos, saltos de línea, caracteres de control, espacios raros Unicode y espacios sobrantes al borde o repetidos adentro.
			Errores.push(
				`En ConocimientosDirector cada elemento tiene que ser un texto no vacío en una sola línea, sin tabulaciones ni espacios sobrantes, y hay ${JSON.stringify(área)}.`);
		} else {

			const normalizada = área.normalize('NFC').toLocaleLowerCase('es');
			if (vistas.has(normalizada)) Errores.push(`En ConocimientosDirector está repetida el área ${JSON.stringify(área)}.`);
			vistas.add(normalizada);

		}

	}

}


function ComprobarSesión(modelo, razonamiento) { // Comprueba que la sesión que lidera sea la que piden las preferencias: la versión de hoy de la familia del Líder, según Modelos.json, y su razonamiento si se conoce. También reconoce en Antigravity identificadores con el razonamiento al final, como gemini-4-neon-high de agy models. Si no, sale con el código 2.

	const resuelto = ResolverModeloDeSesión(modelo);
	const título = 'La sesión no es la que piden las preferencias:';
	if (resuelto === null) {

		const pedidos = Object.entries(Preferencias.Modelos).map(([nombre, papeles]) => // Lo que piden para el Líder en cada sección, para que el Director sepa qué escoger en la ventana de su programa.
			`${Describir(nombre, papeles.Líder)} en ${nombre}`);
		Detener(título,
			[`El modelo ${modelo} no es la versión de hoy de ninguna familia de Programas/Preferencias/Modelos.json. Pasa el nombre completo del modelo, y si es una versión más nueva, actualiza Modelos.json. Las preferencias le piden al Líder ${pedidos.join(', o ')}.`], 2);

	} else if (resuelto.nivel !== null && razonamiento !== undefined && resuelto.nivel !== razonamiento) {
		Detener(título,
			[`El identificador ${modelo} indica razonamiento ${resuelto.nivel}, pero se pasó --razonamiento ${razonamiento}.`], 2);
	} else {

		const { programa, modeloBase, nivel } = resuelto;
		const razonamientoEfectivo = razonamiento ?? nivel; // Si el identificador trae sufijo de esfuerzo (como gemini-4-neon-high), también sirve para validar el razonamiento aunque falte --razonamiento.
		const líder = Preferencias.Modelos[programa]?.Líder;
		if (líder === undefined) {
			Detener(título,
				[`La sesión es de ${programa}, y ${RutaPreferencias} no tiene su sección. Abre un programa que sí la tenga, o agrégale su sección a las preferencias.`], 2);
		} else if (Programas[programa].Familias[líder.Modelo] !== modeloBase ||
			(razonamientoEfectivo !== null && razonamientoEfectivo !== undefined && líder.Razonamiento !== razonamientoEfectivo)) {
			const sesiónTexto = razonamientoEfectivo ? `${modeloBase} con ${razonamientoEfectivo}` : modeloBase;
			Detener(título,
				[`La sesión es ${sesiónTexto}, y las preferencias le piden al Líder ${Describir(programa, líder)}. Cambia el modelo o el razonamiento en la ventana de ${programa}, o cambia ${RutaPreferencias}.`], 2);
		}

	}

}


function ComprobarProgramaDeSesión(programa) { // Comprueba que el programa de la sesión exista en Modelos.json y tenga su sección en Preferencias.json, para los clientes que no exponen su modelo ni su razonamiento.

	const título = 'La sesión no es la que piden las preferencias:';
	if (!Object.hasOwn(Programas, programa)) {
		Detener(título, [`El programa ${programa} no se conoce: tiene que ser ${UnirLista(Object.keys(Programas), 'o')}.`], 1);
	} else if (Preferencias.Modelos[programa] === undefined) {
		Detener(título,
			[`La sesión es de ${programa}, y ${RutaPreferencias} no tiene su sección. Abre un programa que sí la tenga, o agrégale su sección a las preferencias.`], 2);
	}

}


function ResolverModeloDeSesión(modelo) { // Busca el programa y modelo base que corresponden a un identificador exacto (como gemini-4-neon) o, solo en Antigravity, a una variante con sufijo de razonamiento publicada por agy models (como gemini-4-neon-high).

	for (const [programa, datos] of Object.entries(Programas)) {

		for (const [familia, nombreBase] of Object.entries(datos.Familias)) {

			if (modelo === nombreBase) return { programa, modeloBase: nombreBase, nivel: null };
			if (programa === 'Antigravity') {

				const niveles = datos.RazonamientosPorFamilia?.[familia] ?? datos.Razonamientos;
				for (const nivel of niveles) {
					if (modelo === `${nombreBase}-${nivel}`) return { programa, modeloBase: nombreBase, nivel };
				}

			}

		}

	}
	return null;

}


function Resumen() { // Lo que dicen las preferencias, en pocas líneas, para que la habilidad lo tenga a la vista sin volver a leer el archivo.

	const líneas = ['Las preferencias están bien.'];
	const versión = LeerVersiónDelPaquete();
	if (versión !== null) líneas.push(`Versión del paquete: ${versión}.`);
	líneas.push(`Preferencias: ${RutaPreferencias}.`);
	if (Argumentos.modelo !== undefined) {

		const resuelto = ResolverModeloDeSesión(Argumentos.modelo);
		const razonamientoConfirmado = Argumentos.razonamiento ?? resuelto?.nivel ?? null;
		if (razonamientoConfirmado !== null) {
			líneas.push(`La sesión, ${Argumentos.modelo} con ${razonamientoConfirmado}, es la que piden para el Líder.`);
		} else {
			líneas.push(`La sesión, ${Argumentos.modelo}, coincide en modelo con el Líder (el razonamiento de la sesión no estaba disponible).`);
		}

	}
	for (const [programa, papeles] of Object.entries(Preferencias.Modelos)) {

		const { Líder: líder, Implementador: implementador, RevisorEtapa: revisorEtapa, RevisorPrincipal: revisorPrincipal } = papeles;
		const origen = r => r.Programa === programa ? 'del mismo programa' : `de ${r.Programa}`; // Un revisor del mismo programa de la sección no es un revisor externo.
		líneas.push(
			`Con ${programa}: el Líder usa ${Describir(programa, líder)}, el Implementador usa ${Describir(programa, implementador)}, el Revisor de Etapa es ${origen(revisorEtapa)} y usa ${Describir(revisorEtapa.Programa, revisorEtapa)}, y el Revisor Principal es ${origen(revisorPrincipal)} y usa ${Describir(revisorPrincipal.Programa, revisorPrincipal)}.`);

	}
	const activadas = Paradas.filter(parada => Preferencias.Paradas[parada]);
	const desactivadas = Paradas.filter(parada => !Preferencias.Paradas[parada]);
	líneas.push(`Paradas activadas: ${activadas.join(', ')}. Desactivadas: ${desactivadas.length > 0 ? desactivadas.join(', ') : 'ninguna'}.`);
	líneas.push(
		`Vueltas máximas de los revisores: ${VueltasMáximas.map(revisor => `${revisor} ${Preferencias.VueltasMáximas[revisor]}`).join(', ')}.`);
	líneas.push(`Pruebas gemelas: ${Preferencias.PruebasGemelas ? 'activadas' : 'desactivadas'}.`);
	líneas.push(
		`Líneas para una etapa propia: una pieza de un paso va en su propia etapa desde unas ${Preferencias.LíneasParaEtapaPropia} líneas.`);
	líneas.push(`Sugerencia de los MCP de diseño: ${Preferencias.SugerirMcpDiseño ? 'activada' : 'desactivada'}.`);
	const áreas = Preferencias.ConocimientosDirector.length > 0 ? Preferencias.ConocimientosDirector.join(', ') : 'ninguna'; // Muestra las áreas configuradas o 'ninguna' si la lista está vacía.
	líneas.push(`Conocimientos del Director: ${áreas}.`);
	líneas.push(
		'Ojo: el razonamiento se comprueba por programa, salvo en las familias que restringen sus niveles en Modelos.json (como carbon en Antigravity). Si otro modelo no tiene ese nivel, su programa puede usar uno menor.');
	return líneas.join('\n');

}


function Describir(programa, papel) { // La familia de un papel con su nombre exacto de hoy y su razonamiento, como opus (claude-opus-5-5) con xhigh. El nombre exacto es el que se usa con Codex, que no entiende la familia, y al llamar a los revisores por la terminal.
	return `${papel.Modelo} (${Programas[programa].Familias[papel.Modelo]}) con ${papel.Razonamiento}`;
}


function LeerVersiónDelPaquete() { // Devuelve la versión del plugin.json si Comprobar.mjs corre dentro del paquete de habilidades, o null en modo integrado.

	const manifiesto = path.join(Raíz, 'plugin.json');
	if (!fs.existsSync(manifiesto)) return null;
	try {
		const datos = JSON.parse(fs.readFileSync(manifiesto, 'utf8'));
		return typeof datos?.version === 'string' ? datos.version : null;
	} catch {
		return null;
	}

}


function UnirLista(elementos, conjunción) { // Une una lista en español natural, como "Claude, Codex o Antigravity".
	return elementos.length <= 1 ? (elementos[0] ?? '') : `${elementos.slice(0, -1).join(', ')} ${conjunción} ${elementos.at(-1)}`;
}


function Detener(título, errores, código) { // Falla con ruido: dice todo lo que está mal y sale con su código, 1 si las preferencias están mal y 2 si la sesión no es la que piden.
	console.error([título, ...errores.map(error => `- ${error}`)].join('\n'));
	process.exit(código);
}
