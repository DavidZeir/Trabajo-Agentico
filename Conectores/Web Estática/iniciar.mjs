import { createHash } from 'node:crypto'; // Plantilla de npm run iniciar para sitios web estáticos. Copia este archivo a Programas/iniciar.mjs y ajusta CarpetaSitio si tu sitio usa otro nombre.
import { appendFileSync, createReadStream, mkdirSync, statSync } from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';


const CarpetaProyecto = fileURLToPath(new URL('../', import.meta.url));
const CarpetaSitio = 'sitio'; // Reemplaza por la carpeta donde viven los archivos del sitio, como 'public'.
const PuertoBase = 4200;
const RangoPuertos = 800; // Permite 800 puertos derivados (4200 a 4999), fuera de los puertos bloqueados por fetch, para que varias copias corran en paralelo sin chocar.
const IntentosPuerto = 100; // Si el puerto derivado está ocupado, prueba los siguientes puertos libres consecutivos.
const TiposMime = {
	'.html': 'text/html; charset=utf-8',
	'.css': 'text/css; charset=utf-8',
	'.js': 'text/javascript; charset=utf-8',
	'.mjs': 'text/javascript; charset=utf-8',
	'.json': 'application/json; charset=utf-8',
	'.svg': 'image/svg+xml',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.webp': 'image/webp',
	'.ico': 'image/x-icon',
	'.woff2': 'font/woff2',
	'.txt': 'text/plain; charset=utf-8',
	'.xml': 'application/xml; charset=utf-8'
};


function CalcularPuerto(carpeta) { // Deriva un puerto estable de la ruta de la copia de trabajo para que cada copia tenga el suyo.
	const hash = createHash('sha256').update(path.resolve(carpeta)).digest();
	return PuertoBase + (hash.readUInt16BE(0) % RangoPuertos);
}


export function ResolverArchivoSitio(raíz, rutaUrl) { // Comparte la misma resolución de rutas entre el servidor HTTP y el Verificador.

	let rutaDecodificada;
	try {
		rutaDecodificada = decodeURIComponent(rutaUrl);
	} catch {
		return { estado: 'invalido', ruta: null };
	}
	const relativa = rutaDecodificada.endsWith('/') ? `${rutaDecodificada}index.html` : rutaDecodificada;
	const destino = path.resolve(raíz, `.${relativa}`);
	const dentroDeRaíz = destino === raíz || destino.startsWith(`${raíz}${path.sep}`); // Bloquea rutas con '..' que intenten salir de la carpeta del sitio.
	if (!dentroDeRaíz) return { estado: 'fuera', ruta: null };
	const información = statSync(destino, { throwIfNoEntry: false });
	if (!información?.isFile()) return { estado: 'no_encontrado', ruta: destino };
	return { estado: 'archivo', ruta: destino };

}


export async function IniciarServidor({ carpetaSitio = path.join(CarpetaProyecto, CarpetaSitio), puerto = CalcularPuerto(CarpetaProyecto) } = {}) {

	const raíz = path.resolve(carpetaSitio);
	if (!statSync(raíz, { throwIfNoEntry: false })?.isDirectory())
		throw new Error(`No existe la carpeta del sitio: ${carpetaSitio}.`);
	let últimoError = null;
	for (let intento = 0; intento < IntentosPuerto; intento++) {

		const puertoActual = puerto === 0 ? 0 : puerto + intento;
		try {
			return await EscucharEnPuerto(raíz, puertoActual);
		} catch (error) {
			if (error.code !== 'EADDRINUSE' || puerto === 0) throw error;
			últimoError = error;
		}

	}
	throw últimoError;

}


function EscucharEnPuerto(raíz, puerto) {

	const servidor = http.createServer((solicitud, respuesta) => AtenderSolicitud(raíz, solicitud, respuesta));
	return new Promise((resolver, rechazar) => {

		servidor.once('error', rechazar);
		servidor.listen(puerto, '127.0.0.1', () => {
			servidor.off('error', rechazar);
			const dirección = servidor.address();
			resolver({ servidor, url: `http://127.0.0.1:${dirección.port}` });
		});

	});

}


function AtenderSolicitud(raíz, solicitud, respuesta) {

	const rutaUrl = new URL(solicitud.url ?? '/', 'http://127.0.0.1').pathname;
	const resultado = ResolverArchivoSitio(raíz, rutaUrl);
	if (resultado.estado === 'invalido') {

		respuesta.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
		respuesta.end('Ruta inválida');

	} else if (resultado.estado !== 'archivo') {

		respuesta.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
		respuesta.end('No encontrado');

	} else {

		const extensión = path.extname(resultado.ruta).toLowerCase();
		respuesta.writeHead(200, { 'Content-Type': TiposMime[extensión] ?? 'application/octet-stream' });
		createReadStream(resultado.ruta).pipe(respuesta);

	}

}


if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) { // Solo arranca el servidor de consola cuando este archivo se ejecuta directamente, no cuando lo importa el Verificador.

	IniciarServidor().then(({ url }) => {

		const línea = `Sitio disponible en ${url} (PID: ${process.pid})`;
		const carpetaTemporal = path.join(CarpetaProyecto, 'Temporal');
		mkdirSync(carpetaTemporal, { recursive: true });
		appendFileSync(path.join(carpetaTemporal, 'iniciar.log'), `${new Date().toISOString()} ${línea}\n`, 'utf8'); // Deja registro en Temporal/ con la URL y el proceso para cerrar solo esta copia.
		console.log(línea);

	}).catch(error => {
		console.error(`No se pudo iniciar el servidor: ${error.message}`);
		process.exit(1);
	});

}
