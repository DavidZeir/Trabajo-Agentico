import fs from 'node:fs'; // Construye Locales/AGENTS.md, el que leen Claude y Codex, juntando lo de Trabajo Agéntico, los conocimientos del Director en Locales/Preferencias.json y lo propio de Locales/Agents Personal.md.
import path from 'node:path';
import { fileURLToPath } from 'node:url';


const Raíz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..'); // La carpeta de Trabajo Agéntico, dos niveles arriba de Programas/Agents Global, la carpeta de este archivo.
const RutaDeLaPlantilla = path.join(Raíz, 'Plantillas', 'Agents Global.md'); // Lo de Trabajo Agéntico, que está en git.
const RutaPreferencias = path.join(Raíz, 'Locales', 'Preferencias.json'); // Las preferencias del Director, de donde se lee ConocimientosDirector para rellenar la sección fija del AGENTS.md.
const RutaPersonal = path.join(Raíz, 'Locales', 'Agents Personal.md'); // Lo de quien usa Trabajo Agéntico, que está fuera de git y puede no existir.
const RutaDestino = path.join(Raíz, 'Locales', 'AGENTS.md'); // El que leen Claude, por la línea de su CLAUDE.md, y Codex, por su enlace. Por eso no cambia de lugar.
const MarcadorConocimientos = '[[Conocimientos del Director]]'; // El marcador en Plantillas/Agents Global.md que se rellena con ConocimientosDirector de Locales/Preferencias.json.
const Aviso = // La primera línea del archivo, para que ninguna IA lo edite y sepa cómo volver a construirlo.
	'Este archivo lo construye `Programas/Agents Global/Construir.mjs`, juntando `Plantillas/Agents Global.md`, `ConocimientosDirector` de `Locales/Preferencias.json` y `Locales/Agents Personal.md`. No lo edites: edita esas fuentes y vuelve a correr `node "Programas/Agents Global/Construir.mjs"` en la carpeta de Trabajo Agéntico. Córrelo también después de traer cambios de Trabajo Agéntico, porque pudo cambiar `Plantillas/Agents Global.md`.';

if (!fs.existsSync(RutaDeLaPlantilla)) Detener(`no existe ${RutaDeLaPlantilla}.`); // Sin la plantilla no hay nada que construir.

const Conocimientos = LeerConocimientosDirector();
const TextoPlantilla = fs.readFileSync(RutaDeLaPlantilla, 'utf8').trim();
if (TextoPlantilla.split(MarcadorConocimientos).length - 1 !== 1) Detener( // Falla con ruido si se borró o duplicó el marcador en la plantilla.
	`${RutaDeLaPlantilla} tiene que incluir ${MarcadorConocimientos} una sola vez.`);
const DeLaPlantilla = TextoPlantilla
	.replace('[[Ruta de Trabajo Agéntico]]', () => Raíz) // El glosario muestra la ruta de este computador. Las habilidades conservan el prefijo <Trabajo Agéntico>.
	.replace(MarcadorConocimientos, () => Conocimientos);
const Personal = fs.existsSync(RutaPersonal) ? fs.readFileSync(RutaPersonal, 'utf8').trim() : ''; // Si no existe o está vacío, el archivo se construye sin reglas personales aparte.
const Contenido = [Aviso, DeLaPlantilla, Personal].filter(parte => parte !== '').join('\n\n') + '\n'; // Las partes van separadas por una línea en blanco, como secciones de un mismo archivo.

if (fs.existsSync(RutaDestino)) fs.chmodSync(RutaDestino, 0o644); // Le quita el modo de solo lectura que le dejó la construcción anterior, para poder reescribirlo.
fs.writeFileSync(RutaDestino, Contenido, 'utf8'); // En UTF-8 sin BOM, como los demás archivos de Trabajo Agéntico.
fs.chmodSync(RutaDestino, 0o444); // De solo lectura, para que nadie lo edite por error en vez de editar sus fuentes.
const Nota = Personal === '' ? ', sin reglas personales aparte porque Locales/Agents Personal.md no existe o está vacío' : '';
console.log(`Construido Locales/AGENTS.md, con ${Buffer.byteLength(Contenido)} bytes${Nota}.`);


function LeerConocimientosDirector() { // Lee y valida ConocimientosDirector de Locales/Preferencias.json. Falla con ruido si falta el archivo o la clave, o si su valor no es una lista de textos únicos en una sola línea.

	if (!fs.existsSync(RutaPreferencias)) Detener(`no existe ${RutaPreferencias}.`);
	let preferencias;
	try {
		preferencias = JSON.parse(fs.readFileSync(RutaPreferencias, 'utf8'));
	} catch (error) {
		Detener(`${RutaPreferencias} no es un JSON válido: ${error.message}`);
	}
	if (typeof preferencias !== 'object' || preferencias === null || Array.isArray(preferencias))
		Detener(`${RutaPreferencias} tiene que ser un objeto JSON.`);
	if (!('ConocimientosDirector' in preferencias)) Detener(`falta ConocimientosDirector en ${RutaPreferencias}.`);
	const lista = preferencias.ConocimientosDirector;
	if (!Array.isArray(lista)) Detener('ConocimientosDirector en Locales/Preferencias.json tiene que ser una lista de textos.');
	const vistas = new Set(); // Las áreas ya vistas normalizadas y en minúsculas, para atrapar duplicados aunque cambien mayúsculas o tildes compuestas.
	for (const área of lista) {

		if (typeof área !== 'string' || área.trim() === '' || área !== área.trim() || /(?! )\s|\p{Cc}| {2,}/u.test(área)) Detener( // Rechaza vacíos, saltos de línea, caracteres de control, espacios raros Unicode y espacios sobrantes al borde o repetidos adentro.
			`en ConocimientosDirector cada elemento tiene que ser un texto no vacío en una sola línea, sin tabulaciones ni espacios sobrantes, y hay ${JSON.stringify(área)}.`);
		const normalizada = área.normalize('NFC').toLocaleLowerCase('es');
		if (vistas.has(normalizada)) Detener(`en ConocimientosDirector está repetida el área ${JSON.stringify(área)}.`);
		vistas.add(normalizada);

	}
	return lista.length > 0 ? lista.join(', ') : 'ninguna';

}


function Detener(motivo) { // Falla con ruido, en vez de dejar un AGENTS.md incompleto que Claude y Codex leerían sin avisar.
	console.error(`No se pudo construir el AGENTS.md: ${motivo}`);
	process.exit(1);
}
