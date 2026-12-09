import { spawnSync } from 'node:child_process'; // Plantilla del Verificador para aplicaciones de escritorio .NET. Copia este archivo a Programas/verificador.mjs y ajusta las constantes de arriba con los nombres de tu solución.
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';


const CarpetaAplicación = fileURLToPath(new URL('../', import.meta.url));
const CarpetaPruebas = 'MiApp.Pruebas'; // Reemplaza por la carpeta del proyecto de pruebas.
const ProyectoPruebas = `${CarpetaPruebas}/${CarpetaPruebas}.csproj`; // Compilarlo también compila la aplicación, porque las pruebas la referencian.
const ProyectosFormato = ['MiApp/MiApp.csproj', ProyectoPruebas]; // Todos los proyectos del SDK de .NET que reciben las reglas de Directory.Build.props.
const ConfiguracionesAdicionales = ['Release']; // Configuraciones adicionales (o con símbolos #if distintos a Debug) que compila el modo completo sobre el proyecto de pruebas y la aplicación.
const NamespacesPorCarpeta = [['pesadas', `${CarpetaPruebas}.Pesadas`], ['interfaz', `${CarpetaPruebas}.Interfaz`]]; // El ligero salta las pruebas pesadas y de interfaz por su namespace, así que cada archivo de esas carpetas declara el suyo.
const FiltroLigero = `FullyQualifiedName!~${CarpetaPruebas}.Pesadas.&FullyQualifiedName!~${CarpetaPruebas}.Interfaz.&Name!~Error arreglado:`; // Pensado para MSTest con VSTest, donde Name es el nombre mostrado de la prueba. Como !~ busca en cualquier posición, la frase 'Error arreglado:' queda reservada en todo el nombre mostrado. Si el proyecto usa otro corredor (como xUnit o NUnit), ajusta este filtro.
const CarpetaResultados = 'TestResults/Verificador'; // Queda cubierta por [Tt]est[Rr]esult*/ en .gitignore, también en subproyectos, y conserva su propia subcarpeta limpia.
const InformePruebas = 'Verificador.trx';
const LímitePruebasLigerasMs = 5000; // Techo de referencia para la ejecución de las pruebas ligeras, sin contar la compilación ni el inicio de dotnet test. Si se supera, se imprime un aviso sin fallar.
const CantidadMásLentas = 5;


function EjecutarVerificador() {

	const modo = process.argv.slice(2).join(' '); // Las palabras que llegan después de npm run verificador, juntas, para que más de una palabra también se rechace.
	if (modo !== 'ligero' && modo !== 'completo') // Sin la palabra de su modo, el Verificador se detiene en vez de escoger uno por su cuenta.
		Fallar(`El Verificador necesita la palabra de su modo${modo ? `, y no conoce '${modo}'` : ''}. Se corre con npm run verificador ligero, o con npm run verificador completo.`);
	const completo = modo === 'completo';
	RevisarNamespaces();
	Ejecutar(['build', ProyectoPruebas, '-c', 'Debug', '--no-restore']); // Con TreatWarningsAsErrors y las reglas de Directory.Build.props y .editorconfig, cualquier aviso detiene la compilación.
	if (completo) {

		for (const configuración of ConfiguracionesAdicionales) Ejecutar(['build', ProyectoPruebas, '-c', configuración,
			'--no-restore']);
		for (const proyecto of ProyectosFormato) { // dotnet format no revisa los proyectos referenciados, así que corre un proyecto a la vez. Va solo en el completo porque tarda varios segundos por proyecto.
			Ejecutar(['format', 'style', proyecto, '--verify-no-changes', '--no-restore']);
			Ejecutar(['format', 'analyzers', proyecto, '--verify-no-changes', '--no-restore']);
		}

	}
	const pruebas = CorrerPruebas(completo);
	if (!completo) AvisarSiLasLigerasTardan(pruebas);
	console.log(`\nEl Verificador ${modo} pasó.`);

}


function RevisarNamespaces() { // Si un archivo de pesadas/ o de interfaz/ no declara el namespace de su carpeta, sus pruebas se colarían en el Verificador ligero.

	console.log(`\n> Revisión de los namespaces de ${CarpetaPruebas}`);
	const errores = [];
	for (const [carpeta, namespace] of NamespacesPorCarpeta) {

		const raíz = path.join(CarpetaAplicación, CarpetaPruebas, carpeta);
		if (existsSync(raíz)) {

			for (const archivo of readdirSync(raíz, { recursive: true }).filter(nombre => nombre.endsWith('.cs'))) {

				const rutaRelativa = `${CarpetaPruebas}/${carpeta}/${archivo.replaceAll('\\', '/')}`;
				const crudo = readFileSync(path.join(raíz, archivo), 'utf8');
				if (crudo.startsWith('\uFEFF'))
					errores.push(`${rutaRelativa} tiene marca BOM de UTF-8. Guárdalo en UTF-8 sin BOM.`);
				const código = crudo.replace(/^\uFEFF/, '');
				const declarados = [...código.matchAll(/^namespace\s+([^\s;{]+)/gm)].map(coincidencia => coincidencia[1]); // En columna 0, donde van las declaraciones con namespace de archivo (IDE0161).
				if (declarados.length !== 1 || declarados[0] !== namespace)
					errores.push(`${rutaRelativa} declara ${declarados.join(', ') || 'ningún namespace'}, y debe declarar ${namespace}.`);

			}

		}

	}
	if (errores.length > 0) {
		const lista = errores.map(error => `  - ${error}`).join('\n');
		Fallar(`El Verificador falló en la revisión de los namespaces de ${CarpetaPruebas}:\n${lista}\nCada archivo de pesadas/ y de interfaz/ declara el namespace de su carpeta, para que el Verificador ligero salte sus pruebas.`);
	}

}


function Ejecutar(argumentos) { // Corre un comando de dotnet en la carpeta de la aplicación, con su salida en la consola, y detiene el Verificador si falla.

	const comando = `dotnet ${argumentos.map(argumento => (argumento.includes(' ') ? `"${argumento}"` : argumento)).join(' ')}`;
	console.log(`\n> ${comando}`);
	const resultado = spawnSync('dotnet', argumentos, { cwd: CarpetaAplicación, stdio: 'inherit' });
	if (resultado.status !== 0) Fallar(`El Verificador falló en: ${comando}${resultado.error ? `. ${resultado.error.message}` : ''}`);

}


function CorrerPruebas(completo) { // Corre las pruebas ya compiladas y devuelve las que se ejecutaron, leídas del informe TRX que escribe dotnet test.

	rmSync(path.join(CarpetaAplicación, CarpetaResultados), { recursive: true, force: true }); // Sin el informe de una corrida anterior, que se podría leer como si fuera de esta.
	const filtro = completo ? [] : ['--filter', FiltroLigero];
	Ejecutar(['test', ProyectoPruebas, '-c', 'Debug', '--no-build', ...filtro, '--results-directory', CarpetaResultados, '--logger',
		`trx;LogFileName=${InformePruebas}`]);
	const rutaInforme = path.join(CarpetaAplicación, CarpetaResultados, InformePruebas);
	if (!existsSync(rutaInforme))
		Fallar(`El Verificador falló en las pruebas: no se generó ${InformePruebas}. Revisa que ${CarpetaPruebas} use MSTest con VSTest.`);
	const informe = readFileSync(rutaInforme, 'utf8');
	const ejecutadas = Number(/<Counters [^>]*\bexecuted="(\d+)"/.exec(informe)?.[1] ?? 0);
	if (ejecutadas === 0) // dotnet test puede terminar sin error aunque no haya ejecutado ninguna prueba, por ejemplo si el proyecto no estaba restaurado o si el filtro no encontró nada.
		Fallar(`El Verificador falló en las pruebas: dotnet test no ejecutó ninguna. Revisa que ${CarpetaPruebas} esté restaurado y que el filtro encuentre pruebas.`);
	return LeerPruebas(informe);

}


function LeerPruebas(informe) { // Cada prueba del informe, con su clase, su nombre, su intervalo de ejecución y su duración.

	const clases = new Map([...informe.matchAll(/<UnitTest [^>]*\bid="([^"]+)"[^>]*>[\s\S]*?<TestMethod [^>]*\bclassName="([^"]+)"/g)]
		.map(coincidencia => [coincidencia[1], coincidencia[2]]));
	const pruebas = [...informe.matchAll(/<UnitTestResult [^>]*>/g)].map(([etiqueta]) => {

		const atributo = nombre => DecodificarXml(new RegExp(`\\b${nombre}="([^"]*)"`).exec(etiqueta)?.[1] ?? '');
		const [horas, minutos, segundos] = atributo('duration').split(':').map(Number); // La duración que mide el corredor para la prueba, más exacta que la diferencia entre su inicio y su fin.
		return { nombre: `${clases.get(atributo('testId')) ?? ''}.${atributo('testName')}`, inicio: Date.parse(atributo('startTime')),
			fin: Date.parse(atributo('endTime')), duraciónMs: ((horas * 60 + minutos) * 60 + segundos) * 1000 };

	});
	return pruebas.filter(prueba => Number.isFinite(prueba.inicio) && Number.isFinite(prueba.fin) && Number.isFinite(prueba.duraciónMs));

}


function DecodificarXml(texto) {
	return texto.replaceAll('&quot;', '"').replaceAll('&apos;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>')
		.replaceAll('&amp;', '&'); // &amp; va de último, para no volver a decodificar lo que ya se decodificó.
}


function AvisarSiLasLigerasTardan(pruebas) { // Mide la ejecución de las pruebas ligeras desde que empieza la primera hasta que termina la última, sin la compilación ni el inicio de dotnet test, y avisa sin fallar si pasa del límite.

	const totalMs = pruebas.length === 0 ? 0 : Math.max(...pruebas.map(prueba => prueba.fin)) - Math.min(...pruebas.map(prueba => prueba.inicio));
	if (totalMs > LímitePruebasLigerasMs) {

		const másLentas = [...pruebas].sort((a, b) => b.duraciónMs - a.duraciónMs).slice(0, CantidadMásLentas);
		const segundos = (Math.ceil(totalMs / 10) / 100).toFixed(2).replace('.', ','); // Redondea hacia arriba a la centésima para no mostrar 5,00 s cuando el total pasa por pocos milisegundos.
		console.warn(`\nAviso: La ejecución de las pruebas ligeras tardó ${segundos} s y supera el límite de ${LímitePruebasLigerasMs / 1000} s.`);
		console.warn('Las más lentas:');
		for (const prueba of másLentas) console.warn(`  - ${prueba.nombre} (${Math.round(prueba.duraciónMs)} ms)`);
		console.warn(`Considera correr /limpiar-pruebas o mover las más lentas a ${CarpetaPruebas}/pesadas/, con el namespace ${CarpetaPruebas}.Pesadas.`);

	}

}


function Fallar(mensaje) {
	console.error(`\n${mensaje}`);
	process.exit(1);
}


EjecutarVerificador();
