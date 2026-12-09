import { execFileSync } from 'node:child_process'; // Plantilla de npm run alistar para sitios web estáticos. Copia este archivo a Programas/alistar.mjs y ajusta CarpetaSitio y ArchivosBase si tu sitio usa otros nombres.
import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';


const CarpetaProyecto = fileURLToPath(new URL('../', import.meta.url));
const CarpetaSitio = 'sitio'; // Reemplaza por la carpeta donde viven los archivos del sitio, como 'public'.
const ArchivosBase = ['index.html']; // Archivos mínimos dentro de CarpetaSitio que deben existir para considerar lista la copia.

try {

	ComprobarCopiaDeTrabajo(); // Descarta la carpeta principal del Director antes de instalar o tocar nada.
	const rutaSitio = path.join(CarpetaProyecto, CarpetaSitio);
	if (!statSync(rutaSitio, { throwIfNoEntry: false })?.isDirectory())
		throw new Error(`Falta la carpeta '${CarpetaSitio}' en la copia de trabajo.`);
	for (const archivo of ArchivosBase) {
		if (!statSync(path.join(rutaSitio, archivo), { throwIfNoEntry: false })?.isFile())
			throw new Error(`Falta el archivo base '${CarpetaSitio}/${archivo}' en la copia de trabajo.`);
	}
	InstalarDependenciasSiExisten();
	console.log('La copia de trabajo está lista.');

} catch (error) {
	console.error(`npm run alistar se detuvo. ${error.message} Corrige el problema y vuelve a alistar la copia.`);
	process.exitCode = 1;
}


function ComprobarCopiaDeTrabajo() {

	const opciones = { cwd: CarpetaProyecto, encoding: 'utf8' };
	const raízCopia = execFileSync('git', ['rev-parse', '--show-toplevel'], opciones).trimEnd();
	const copias = execFileSync('git', ['worktree', 'list', '--porcelain', '-z'], opciones); // Git lista primero la carpeta principal. El formato terminado en cero conserva rutas con espacios y tildes.
	const raízPrincipal = copias.slice('worktree '.length, copias.indexOf('\0'));
	if (path.relative(raízPrincipal, raízCopia) === '')
		throw new Error('Esta es la carpeta principal. Ejecuta npm run alistar solo en una copia de trabajo.');

}


function InstalarDependenciasSiExisten() { // Si el proyecto no tiene dependencias en package.json termina sin instalar nada. Si luego agrega paquetes (como un linter o Playwright), corre npm ci.

	const rutaPaquete = path.join(CarpetaProyecto, 'package.json');
	const paquete = JSON.parse(readFileSync(rutaPaquete, 'utf8'));
	const tieneDependencias = Object.keys(paquete.dependencies ?? {}).length > 0
		|| Object.keys(paquete.devDependencies ?? {}).length > 0;
	if (tieneDependencias) {

		console.log('npm ci');
		const rutaNpm = process.env.npm_execpath; // Al invocar con npm run alistar, ejecutar npm vía Node evita el error EINVAL de npm.cmd en Windows.
		if (rutaNpm)
			execFileSync(process.execPath, [rutaNpm, 'ci'], { cwd: CarpetaProyecto, stdio: 'inherit' });
		else
			execFileSync('npm', ['ci'], { cwd: CarpetaProyecto, stdio: 'inherit', shell: process.platform === 'win32' });

	}

}
