import { execFileSync, spawnSync } from 'node:child_process'; // Prepara la copia pública de un proyecto. Para Trabajo Agéntico copia los archivos del método que están en git y publica Portada.md como README de GitHub. Para los demás proyectos quita las bases, el historial y los demás archivos y secciones del flujo. El Director revisa y sube el resultado desde la carpeta pública.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';


const [Origen, Destino, ...Extras] = LeerArgumentos(process.argv.slice(2));
const CarpetaTrabajoAgéntico = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..'); // La carpeta de Trabajo Agéntico, que contiene a Programas.
const EnSubcarpeta = path.basename(CarpetaTrabajoAgéntico).toLowerCase() === 'método' &&
	!fs.existsSync(path.join(CarpetaTrabajoAgéntico, '.git')); // La copia pública tiene su propio .git, incluso si quien la instala llama Método a su carpeta.
const CarpetaDelRepositorio = EnSubcarpeta ? path.dirname(CarpetaTrabajoAgéntico) : CarpetaTrabajoAgéntico;
const EsTrabajoAgéntico = fs.existsSync(Origen) &&
	[CarpetaDelRepositorio, CarpetaTrabajoAgéntico].some(carpeta => path.relative(fs.realpathSync(carpeta), fs.realpathSync(Origen)) === ''); // Compara rutas reales para reconocer el mismo clon confiable donde vive este Copiar.mjs.
const GeneradorPrivadoConfiable = path.join(CarpetaDelRepositorio, 'Programas', 'Copiar Trabajo Agéntico.mjs');
if (EsTrabajoAgéntico && EnSubcarpeta) { // En el repositorio privado de desarrollo delega siempre en su propio generador privado (o falla con ruido si falta), para no ejecutar código de un origen ajeno ni caer en la copia antigua.

	if (!fs.existsSync(GeneradorPrivadoConfiable)) Detener('Falta el generador privado de Trabajo Agéntico:',
		[`No existe ${GeneradorPrivadoConfiable}.`]);
	const corrida = spawnSync(process.execPath, [GeneradorPrivadoConfiable, Destino, ...Extras], { stdio: 'inherit' });
	process.exit(corrida.status ?? 1);

}
if (Extras.length > 0) Detener('No entendí cómo me llamaron:',
	[`Sobran argumentos: ${Extras.join(' ')}. Para proyectos normales se usa solo con dos carpetas: origen y destino.`]);
const CarpetaDeLectura = EsTrabajoAgéntico ? CarpetaTrabajoAgéntico : Origen; // La lista de git y el contenido de los archivos salen de la misma carpeta. Método/ queda en la raíz de la copia pública.
const PlantillaGitignore = path.join(CarpetaTrabajoAgéntico, 'Plantillas', 'Plantilla .gitignore'); // De aquí salen los bloques del flujo que se quitan del .gitignore, con el mismo texto que el inicio de un proyecto copia en el suyo.
const PlantillaPermisos = path.join(CarpetaTrabajoAgéntico, 'Plantillas', 'Plantilla .claude', 'settings.json');
const ReglasDeLectura = JSON.parse(fs.readFileSync(PlantillaPermisos, 'utf8')).permissions.deny;
const PatronesDeClaves = ReglasDeLectura.filter(regla => regla.startsWith('Read(**/')).map(regla => regla.slice(8, -1)); // Nombres que el método prohíbe leer en cualquier carpeta, como .env.*, *.pem y Secretos/**.
const RutasDeClaves = PatronesDeClaves.map(patrón => {
	const [nombre, descendientes] = patrón.split('/');
	const expresión = nombre.replaceAll('.', '\\.').replaceAll('*', '[^/]*'); // El asterisco también cubre los nombres que empiezan por punto.
	return new RegExp('(?:^|/)' + expresión + (descendientes ? '/' : '$'), 'i');
});
const RutasDelFlujo = ['Bases/', 'Historial/', '.ignore', 'Archivos/', 'Fuera de Git.md'].map(ruta => ruta.toLowerCase()); // Las rutas del flujo se comparan sin distinguir mayúsculas. Las que terminan en barra son carpetas.
const TítuloDeLaSección = '## Trabajo Agéntico'; // El AGENTS.md de un proyecto del flujo empieza con esta sección, que sale de Plantillas/Agents Proyecto.md.
const LíneaDeGuiones = /^-{10,}\s*$/; // La línea que separa la sección de Trabajo Agéntico de lo propio del proyecto. Puede traer espacios o tabulaciones al final.

ComprobarCarpetas();
const RaízDeLectura = fs.realpathSync(CarpetaDeLectura);
const Contenidos = new Map();
for (const ruta of ListarArchivos()) {

	const archivo = path.join(CarpetaDeLectura, ruta);
	const real = fs.realpathSync(archivo);
	if (EsTrabajoAgéntico && !EstáDentro(RaízDeLectura, real)) Detener('Un enlace sale de la carpeta del método:', [ruta]);
	if (!EsRutaDeClaves(real)) Contenidos.set(ruta, fs.readFileSync(real)); // Un enlace con nombre corriente tampoco puede copiar una clave.

}
if (!EsTrabajoAgéntico) { // Trabajo Agéntico no tiene AGENTS.md en git ni los bloques de la plantilla en su .gitignore, que son solo de los proyectos.

	Contenidos.set('AGENTS.md', QuitarSecciónDelAgents(LeerDelOrigen('AGENTS.md')));
	Contenidos.set('.gitignore', QuitarBloquesDelGitignore(LeerDelOrigen('.gitignore')));
	ComprobarCopia();

}
ActualizarDestino(); // Conserva los archivos locales que git ignora, incluso si el origen trae un archivo con el mismo nombre.
for (const [ruta, contenido] of Contenidos) Escribir(ruta, contenido);
MostrarResultado();


function LeerArgumentos(argumentos) { // Las dos carpetas, la del proyecto y la pública, como rutas completas, más banderas opcionales cuando delega en el generador privado de Trabajo Agéntico.

	if (argumentos.length < 2) Detener('No entendí cómo me llamaron:',
		[`Se usa con dos carpetas: node "${path.relative(process.cwd(), fileURLToPath(import.meta.url))}" "carpeta del proyecto" "carpeta pública".`]);
	return [path.resolve(argumentos[0]), path.resolve(argumentos[1]), ...argumentos.slice(2)];

}


function ComprobarCarpetas() { // Antes de hacer cambios, que las dos carpetas existan, que sean distintas y que la pública sea un repositorio de git sin cambios pendientes.

	const errores = [];
	for (const carpeta of [Origen, Destino])
		if (!fs.existsSync(carpeta)) errores.push(`No existe ${carpeta}.`);
	if (errores.length > 0) Detener('No encontré las carpetas:', errores);
	const repositorio = EsTrabajoAgéntico ? CarpetaDelRepositorio : Origen; // Aunque se indique Método/ como origen, la carpeta pública debe quedar fuera de todo el repositorio privado.
	const raízReal = fs.realpathSync(repositorio);
	const destinoReal = fs.realpathSync(Destino);
	if (EstáDentro(raízReal, destinoReal) || EstáDentro(destinoReal, raízReal)) Detener('Las carpetas se cruzan:',
		['La carpeta pública no puede ser la del proyecto, ni estar dentro de ella, ni contenerla.']); // Si se cruzaran, vaciar la pública borraría el proyecto.
	if (!fs.existsSync(path.join(repositorio, '.git'))) Detener('El proyecto no es un repositorio de git:',
		[`${repositorio} no tiene .git, y hace falta para saber qué archivos copiar.`]);
	if (!fs.existsSync(path.join(Destino, '.git'))) Detener('La carpeta pública no es un repositorio de git:',
		[`${Destino} no tiene .git. Tiene que ser el clon del repositorio público.`]);
	const pendientes = Git(Destino, 'status', '--porcelain', '--untracked-files=normal');
	if (pendientes !== '') Detener('La carpeta pública tiene cambios sin confirmar:',
		['Confírmalos o descártalos, y vuelve a correr el programa.', ...pendientes.split('\n')]);

}


function EstáDentro(carpeta, ruta) { // Incluye la carpeta misma. Una ruta de otro disco es absoluta y una que sale de la carpeta empieza con el segmento '..'.
	const relativa = path.relative(carpeta, ruta);
	return relativa !== '..' && !relativa.startsWith('..' + path.sep) && !path.isAbsolute(relativa);
}


function ListarArchivos() { // Para publicar el método, solo entran los archivos que git ya sigue en su carpeta. En los demás proyectos también entran los nuevos que su .gitignore permite.

	const otros = EsTrabajoAgéntico ? [] : ['--others'];
	const carpetasDeClaves = PatronesDeClaves.filter(patrón => patrón.endsWith('/**')).map(patrón => '--exclude=' + patrón.slice(0, -2)); // Git omite esas carpetas completas al buscar los archivos nuevos.
	const listados = Git(CarpetaDeLectura, 'ls-files', '--cached', ...otros, '--exclude-standard', ...carpetasDeClaves,
		'-z', '--', '.').split('\0');
	const ignoradosEnGit = new Set(Git(CarpetaDeLectura, 'ls-files', '--cached', '--ignored', '--exclude-standard', '-z', '--', '.')
		.split('\0')); // Si una regla de exclusión llegó después de agregar el archivo a git, también se respeta.
	return [...new Set(listados)].filter(ruta => ruta !== '' && !ignoradosEnGit.has(ruta) && !EsRutaDeClaves(ruta)
		&& (EsTrabajoAgéntico || !NoSeCopia(ruta))
		&& fs.statSync(path.join(CarpetaDeLectura, ruta), { throwIfNoEntry: false })?.isFile()); // Un archivo que se borró puede seguir en el índice de git.

}


function EsRutaDeClaves(ruta) { // Comprueba el nombre antes de leer, también si la clave ya estaba en git o falta su regla en .gitignore.
	const normalizada = ruta.split(path.sep).join('/');
	return RutasDeClaves.some(patrón => patrón.test(normalizada));
}


function NoSeCopia(ruta) { // Si una ruta coincide con las que no se copian. Las que terminan en barra son carpetas y cubren todo lo que tienen adentro, y las demás son archivos exactos, para que un archivo que solo empieza igual no quede fuera.
	const minúscula = ruta.toLowerCase();
	return RutasDelFlujo.some(excluida => excluida.endsWith('/') ? minúscula.startsWith(excluida) : minúscula === excluida);
}


function LeerDelOrigen(ruta) { // Un archivo de texto que hay que leer o ajustar antes de copiarlo. Si no está entre los que se copian, se detiene.
	if (!Contenidos.has(ruta)) Detener(`No encontré ${ruta}:`, [`${path.join(CarpetaDeLectura, ruta)} no está entre los archivos que se copian.`]);
	return Contenidos.get(ruta).toString('utf8');
}


function QuitarSecciónDelAgents(texto) { // Quita del AGENTS.md la sección de Trabajo Agéntico, desde su título, en la primera línea, hasta la línea de guiones, con las líneas en blanco que le siguen, para que empiece en lo propio del proyecto.

	const líneas = texto.split('\n');
	const fin = líneas.findIndex(línea => LíneaDeGuiones.test(línea));
	if (líneas[0] !== TítuloDeLaSección || fin === -1) Detener('El AGENTS.md no tiene la forma que espero:',
		[`Tiene que empezar con ${TítuloDeLaSección} y tener después una línea de guiones, que la separa de lo propio del proyecto.`]);
	let siguiente = fin + 1;
	while (siguiente < líneas.length && líneas[siguiente].trim() === '') siguiente++;
	return líneas.slice(siguiente).join('\n');

}


function QuitarBloquesDelGitignore(texto) { // Quita del .gitignore los bloques de la plantilla que nombran las bases, el historial o Archivos, buscando su texto exacto. Los demás bloques de la plantilla, como el de Temporal/, se quedan, porque también los usa el código del proyecto.

	const bloquesDelFlujo = fs.readFileSync(PlantillaGitignore, 'utf8').split(/\n\s*\n/).map(bloque => bloque.trim())
		.filter(bloque => bloque.includes('/Bases/') || bloque.includes('/Historial/') || bloque.includes('/Archivos/'));
	let resultado = texto;
	for (const bloque of bloquesDelFlujo) {

		if (!resultado.includes(`\n\n${bloque}`)) Detener('El .gitignore no tiene un bloque de la plantilla:',
			[`No encontré, con una línea en blanco antes, el bloque que empieza con ${bloque.split('\n')[0]}. Pudo cambiar en la plantilla o en el proyecto.`]);
		resultado = resultado.replace(`\n\n${bloque}`, '');

	}
	return resultado;

}


function ComprobarCopia() { // Una última revisión de lo que se va a copiar en un proyecto, por si en AGENTS.md o en .gitignore quedó algo de la sección o de los bloques del flujo.

	const errores = [];
	const agents = Contenidos.get('AGENTS.md');
	const gitignore = Contenidos.get('.gitignore');
	if (agents.includes(TítuloDeLaSección)) errores.push(`El AGENTS.md todavía tiene la sección ${TítuloDeLaSección}.`);
	if (gitignore.includes('/Bases/') || gitignore.includes('/Historial/') || gitignore.includes('/Archivos/'))
		errores.push('El .gitignore todavía nombra /Bases/, /Historial/ o /Archivos/.');
	if (errores.length > 0) Detener('La copia todavía tiene cosas del flujo:', errores);

}


function ActualizarDestino() {

	const anteriores = Git(Destino, 'ls-files', '--cached', '-z').split('\0').filter(Boolean);
	const candidatas = [...new Set([...anteriores, ...Contenidos.keys()])];
	const consulta = spawnSync('git', ['check-ignore', '--no-index', '-z', '--stdin'], {
		cwd: Destino, encoding: 'utf8', input: candidatas.join('\0') + '\0'
	}); // Consulta las reglas del destino antes de reemplazar su .gitignore. Con --no-index también las respeta para archivos ya confirmados.
	if (consulta.status !== 0 && consulta.status !== 1) Detener('No se pudieron consultar las exclusiones del destino:',
		[consulta.error?.message || consulta.stderr]);
	const ignoradas = new Set(consulta.stdout.split('\0').filter(Boolean)); // Código 1 significa que ninguna ruta está ignorada.
	for (const ruta of ignoradas) Contenidos.delete(ruta);

	const locales = Git(Destino, 'ls-files', '--others', '--ignored', '--exclude-standard', '--directory', '-z');
	for (const ruta of [...locales.split('\0').filter(Boolean), ...ignoradas]) {

		for (let padre = ruta.replace(/\/$/, ''); padre !== '.'; padre = path.posix.dirname(padre))
			if (Contenidos.has(padre)) Detener('La copia reemplazaría una carpeta con archivos locales ignorados:', [padre]);

	}

	const carpetas = new Set();
	for (const ruta of anteriores) {

		if (ignoradas.has(ruta)) continue;
		fs.unlinkSync(path.join(Destino, ruta)); // Solo se retiran archivos que git controla. Quitar el enlace mismo evita escribir en el archivo al que apuntaba.
		for (let padre = path.posix.dirname(ruta); padre !== '.'; padre = path.posix.dirname(padre)) carpetas.add(padre);

	}
	for (const carpeta of [...carpetas].sort((a, b) => b.length - a.length)) {

		const ruta = path.join(Destino, carpeta);
		if (fs.readdirSync(ruta).length === 0) fs.rmdirSync(ruta); // Quita primero las carpetas hijas y solo si quedaron vacías.

	}

}


function Escribir(ruta, contenido) { // Escribe un archivo en la carpeta pública, en la misma ruta que tiene en el proyecto, creando sus carpetas si faltan.
	fs.mkdirSync(path.dirname(path.join(Destino, ruta)), { recursive: true });
	fs.writeFileSync(path.join(Destino, ruta), contenido);
}


function MostrarResultado() { // Dice qué cambió en la carpeta pública desde su último commit, con lo que muestra git, para que el Director lo revise antes de confirmarlo.

	const cambios = Git(Destino, 'status', '--short', '--untracked-files=all');
	if (cambios === '') {
		console.log(`La copia pública quedó igual a su último commit: no hay nada nuevo para subir. Se copiaron ${Contenidos.size} archivos.`);
	} else {

		console.log(`Se copiaron ${Contenidos.size} archivos. Esto cambió en ${Destino}, con ?? para lo nuevo, M para lo cambiado y D para lo borrado:`);
		console.log(cambios);
		console.log('\nNo preparé, no confirmé ni subí nada: revísalo y confírmalo desde la carpeta pública.');

	}

}


function Git(carpeta, ...argumentos) { // Corre git en una carpeta y devuelve su salida, sin los saltos de línea del final. Solo se usa para leer, nunca para cambiar nada.
	return execFileSync('git', argumentos, { cwd: carpeta, encoding: 'utf8' }).trimEnd();
}


function Detener(título, errores) { // Falla con ruido: dice todo lo que está mal y sale con el código 1.
	console.error([título, ...errores.map(error => `- ${error}`)].join('\n'));
	process.exit(1);
}
