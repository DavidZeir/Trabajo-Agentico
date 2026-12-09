import { execFileSync } from 'node:child_process'; // Plantilla de npm run alistar para aplicaciones de escritorio .NET. Copia este archivo a Programas/alistar.mjs y ajusta las dos constantes de arriba con los nombres de tu solución.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';


const CarpetaAplicación = fileURLToPath(new URL('../', import.meta.url));
const ProyectoRestauración = 'MiApp.Pruebas/MiApp.Pruebas.csproj'; // Restaurar el proyecto de pruebas suele cubrir también la aplicación y sus proyectos auxiliares.
const Recursos = []; // Rutas relativas de los recursos locales de 'Fuera de Git.md' que la aplicación necesita en ejecución, como modelos o ejecutables auxiliares. Nunca las claves.

try {

	const principal = BuscarAplicaciónPrincipal(); // Antes de copiar o restaurar se descarta la carpeta que el Director usa para trabajar.
	for (const recurso of Recursos) {

		const origen = path.join(principal, recurso);
		if (!statSync(origen, { throwIfNoEntry: false })?.isFile())
			throw new Error(`Falta ${origen}. Cópialo a la carpeta principal desde el origen indicado en 'Fuera de Git.md'.`);

	}
	for (const recurso of Recursos) {

		const destino = path.join(CarpetaAplicación, recurso);
		mkdirSync(path.dirname(destino), { recursive: true }); // Git tampoco trae las carpetas cuyo único archivo es el recurso ignorado.
		copyFileSync(path.join(principal, recurso), destino); // Cada copia conserva sus propios archivos. Al repetir el comando recibe los que estén ahora en la principal.
		console.log(`Copiado ${recurso}`);

	}
	RestaurarDependencias();
	console.log('La copia de trabajo está lista.');

} catch (error) {
	console.error(`npm run alistar se detuvo. ${error.message} Corrige el problema y vuelve a alistar la copia.`);
	process.exitCode = 1;
}


function BuscarAplicaciónPrincipal() {

	const opciones = { cwd: CarpetaAplicación, encoding: 'utf8' };
	const raízCopia = execFileSync('git', ['rev-parse', '--show-toplevel'], opciones).trimEnd();
	const copias = execFileSync('git', ['worktree', 'list', '--porcelain', '-z'], opciones); // Git lista primero la carpeta principal. El formato terminado en cero conserva las rutas con espacios y tildes.
	const raízPrincipal = copias.slice('worktree '.length, copias.indexOf('\0'));
	if (path.relative(raízPrincipal, raízCopia) === '')
		throw new Error('Esta es la carpeta principal. Ejecuta npm run alistar solo en una copia de trabajo.');
	return path.join(raízPrincipal, path.relative(raízCopia, CarpetaAplicación)); // Conserva la ubicación del subproyecto dentro del repositorio, tanto si es una subcarpeta como si está en la raíz.

}


function RestaurarDependencias() {

	console.log(`dotnet restore ${ProyectoRestauración}`);
	try {
		execFileSync('dotnet', ['restore', ProyectoRestauración], { cwd: CarpetaAplicación, stdio: 'inherit' });
	} catch (error) {
		throw new Error(`Revisa el SDK de .NET y el acceso a los paquetes NuGet. Falló la restauración. ${error.message}`);
	}

}
