# Instalador automatico de Trabajo Agentico (modo paquete de habilidades) para Windows.
# Codigo abierto: revisa todo lo que hace antes de correrlo. Solo instala lo que falte en el computador.

& { # Encapsula todo el script para no dejar variables, funciones ni ErrorActionPreference alterados en la terminal del usuario tras correrlo con iex.
	$ErrorActionPreference = 'Stop'
	$Repositorio = 'DavidZeir/Trabajo-Agentico' # Repositorio publico del paquete de habilidades.
	$UrlRepositorio = "https://github.com/$Repositorio" # Direccion completa para el instalador de Antigravity/Gemini.
	$NodeMinimo = 22 # Version mayor minima de Node.js compatible con los CLI (incluido Claude) y scripts del metodo.

	function ExisteComando([string]$nombre) { # Comprueba si un programa esta disponible en el PATH actual.
		return $null -ne (Get-Command $nombre -ErrorAction SilentlyContinue)
	}

	function ActualizarPath { # Conserva las rutas activas de la sesion (como fnm o nvm) y agrega solo las nuevas de Windows y del usuario.
		$actuales = @($env:Path -split ';' | Where-Object { $_ -ne '' })
		$nuevas = @(
			([Environment]::GetEnvironmentVariable('Path', 'Machine') -split ';')
			([Environment]::GetEnvironmentVariable('Path', 'User') -split ';')
		) | Where-Object { $_ -ne '' }
		$resultado = [System.Collections.Generic.List[string]]::new()
		$vistas = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)
		foreach ($ruta in @($actuales + $nuevas)) {
			if ($vistas.Add($ruta)) { $resultado.Add($ruta) }
		}
		$env:Path = $resultado -join ';'
	}

	function EjecutarSilencioso([scriptblock]$comando) { # Ejecuta un programa externo sin que PowerShell 5.1 convierta avisos de stderr en excepcion al redirigir 2>$null.
		$anterior = $ErrorActionPreference
		$ErrorActionPreference = 'Continue'
		try {
			return & $comando 2>$null
		} finally {
			$ErrorActionPreference = $anterior
		}
	}

	function VersionMayorNode { # Devuelve la version mayor de Node.js instalada o 0 si falta o no responde.
		if (-not ((ExisteComando 'node') -and (ExisteComando 'npm'))) { return 0 }
		$salida = (EjecutarSilencioso { & node -p "process.versions.node.split('.')[0]" }) -join ''
		if ($LASTEXITCODE -ne 0 -or -not ($salida -match '^\d+$')) { return 0 }
		return [int]$salida
	}

	function PedirPlataformas { # Pregunta al usuario que programas de IA usa para instalar solo sus CLI y su plugin.
		Write-Host ''
		Write-Host '=== Instalador de Trabajo Agéntico ===' -ForegroundColor Cyan
		Write-Host 'Solo se instalará lo que falte en tu computador.'
		Write-Host ''
		Write-Host '¿Qué programas vas a usar? Escribe los números separados por coma (ejemplo: 1 o 1,2):'
		Write-Host '  1. Codex/ChatGPT'
		Write-Host '  2. Antigravity/Gemini'
		Write-Host '  3. Claude'
		while ($true) {
			$entrada = (Read-Host 'Tu elección').Trim()
			$partes = $entrada -split ',' | ForEach-Object { $_.Trim() } | Where-Object { $_ -ne '' }
			$validas = $partes | Where-Object { $_ -in @('1', '2', '3') } | Select-Object -Unique
			if ($partes.Count -gt 0 -and $validas.Count -eq $partes.Count) { return @($validas) }
			Write-Host 'Escribe solo números entre 1 y 3 separados por coma (ejemplo: 1 o 1,3).' -ForegroundColor Yellow
		}
	}

	function AsegurarDirectivaPowerShell { # Configura RemoteSigned solo si la directiva efectiva bloquea scripts, sin rebajar una politica AllSigned existente.
		$efectiva = Get-ExecutionPolicy
		if ($efectiva -in @('RemoteSigned', 'Unrestricted', 'Bypass')) {
			Write-Host "[OK] Directiva de PowerShell ya configurada ($efectiva)." -ForegroundColor Green
			return
		}
		if ($efectiva -eq 'AllSigned') {
			throw 'Este equipo exige scripts firmados (AllSigned). Para evitar rebajar esa política por tu cuenta, consulta con el administrador o ajústala manualmente antes de continuar.'
		}
		Write-Host 'Configurando la directiva de ejecución de PowerShell (RemoteSigned para tu usuario)...'
		Set-ExecutionPolicy -Scope CurrentUser RemoteSigned -Force
		Write-Host '[OK] Directiva de PowerShell configurada.' -ForegroundColor Green
	}

	function InstalarConWinget([string]$idPaquete, [string]$nombreVisible, [string]$urlManual) { # Instala un requisito con winget, que solo pide permiso de Windows si hace falta.
		if (-not (ExisteComando 'winget')) {
			throw "Falta $nombreVisible y no se encontró winget en este computador. Instálalo desde $urlManual y vuelve a correr este instalador."
		}
		Write-Host "Instalando $nombreVisible con winget (puede aparecer una ventana de permiso de Windows)..."
		& winget install --id $idPaquete -e --accept-source-agreements --accept-package-agreements | Out-Host
		if ($LASTEXITCODE -ne 0) {
			throw "No se pudo instalar $nombreVisible con winget. Instálalo desde $urlManual y vuelve a correr este instalador."
		}
		ActualizarPath
	}

	function AsegurarGit { # Comprueba si Git responde y lo instala solo si falta.
		if (ExisteComando 'git') {
			EjecutarSilencioso { & git --version } | Out-Null
			if ($LASTEXITCODE -eq 0) {
				Write-Host '[OK] Git ya está instalado.' -ForegroundColor Green
				return $false
			}
		}
		InstalarConWinget 'Git.Git' 'Git' 'https://git-scm.com'
		EjecutarSilencioso { & git --version } | Out-Null
		if ($LASTEXITCODE -ne 0) {
			throw 'Git se instaló pero esta ventana todavía no lo encuentra. Abre un PowerShell nuevo y vuelve a correr este instalador.'
		}
		Write-Host '[OK] Git instalado.' -ForegroundColor Green
		return $true
	}

	function AsegurarNode { # Comprueba si Node.js 22+ y npm estan disponibles y los instala o actualiza solo si faltan.
		$mayor = VersionMayorNode
		if ($mayor -ge $NodeMinimo) {
			Write-Host "[OK] Node.js ya está instalado ($(& node --version))." -ForegroundColor Green
			return $false
		}
		if ($mayor -gt 0) {
			$origenNode = (Get-Command node -ErrorAction SilentlyContinue).Source
			$carpetaNode = if ($origenNode) { Split-Path -Parent $origenNode } else { '' }
			$esGestor = ($origenNode -match '(?i)\\(fnm|fnm_multishells|nvm|volta|scoop|asdf|mise)\\') -or
				($env:NVM_SYMLINK -and $carpetaNode.StartsWith($env:NVM_SYMLINK, [System.StringComparison]::OrdinalIgnoreCase)) -or
				($env:FNM_MULTISHELL_PATH -and $carpetaNode.StartsWith($env:FNM_MULTISHELL_PATH, [System.StringComparison]::OrdinalIgnoreCase))
			if ($esGestor) {
				throw "Se encontró Node.js v$mayor gestionado por '$origenNode', pero se requiere v$NodeMinimo+. Activa Node.js $NodeMinimo+ (se recomienda LTS) en tu gestor de versiones y vuelve a correr este instalador."
			}
			Write-Host "Se encontró Node.js v$mayor, pero se requiere v$NodeMinimo o superior. Instalando Node.js LTS..." -ForegroundColor Yellow
		}
		InstalarConWinget 'OpenJS.NodeJS.LTS' 'Node.js LTS' 'https://nodejs.org'
		if ((VersionMayorNode) -lt $NodeMinimo) {
			throw "Node.js LTS se instaló pero esta ventana todavía no encuentra la versión $NodeMinimo+. Abre un PowerShell nuevo y vuelve a correr este instalador."
		}
		Write-Host "[OK] Node.js instalado ($(& node --version))." -ForegroundColor Green
		return $true
	}

	function InstalarPluginCodex { # Instala el CLI de Codex/ChatGPT si falta y registra o actualiza siempre el catalogo y el plugin.
		$instaloCli = $false
		if (-not (ExisteComando 'codex')) {
			Write-Host 'Instalando el comando de terminal de Codex/ChatGPT...'
			& npm install -g '@openai/codex@latest' | Out-Host
			if ($LASTEXITCODE -ne 0) { throw 'No se pudo instalar @openai/codex.' }
			ActualizarPath
			$instaloCli = $true
		} else {
			Write-Host '[OK] Codex/ChatGPT CLI ya está instalado.' -ForegroundColor Green
		}
		$ayudaCodex = (EjecutarSilencioso { & codex plugin --help }) -join "`n"
		$versionCodex = (EjecutarSilencioso { & codex --version }) -join ' '
		$codexCompatible = $false
		if ($versionCodex -match '(\d+)\.(\d+)\.\d+') {
			$codexCompatible = ([int]$Matches[1] -gt 0) -or ([int]$Matches[2] -ge 142) # El catalogo en raiz (source.path "./") exige Codex 0.142.0 o superior.
		}
		if ($LASTEXITCODE -ne 0 -or -not $codexCompatible -or $ayudaCodex -notmatch 'codex plugin' -or $ayudaCodex -notmatch '\bmarketplace\b') {
			throw 'Tu versión de Codex/ChatGPT CLI es anterior a 0.142.0 o no soporta este formato de plugin. Actualízala con npm install -g @openai/codex@latest y vuelve a correr este instalador.'
		}
		Write-Host 'Instalando o actualizando el plugin en Codex/ChatGPT...'
		$catalogos = (EjecutarSilencioso { & codex plugin marketplace list }) -join "`n"
		if ($catalogos -match '(?m)^trabajo-agentico\b') {
			& codex plugin marketplace upgrade trabajo-agentico | Out-Host
			if ($LASTEXITCODE -ne 0) { throw 'No se pudo actualizar el catálogo de Trabajo Agéntico en Codex/ChatGPT.' }
		} else {
			& codex plugin marketplace add $Repositorio | Out-Host
			if ($LASTEXITCODE -ne 0) { throw 'No se pudo registrar el catálogo de Trabajo Agéntico en Codex/ChatGPT.' }
		}
		& codex plugin add 'trabajo-agentico@trabajo-agentico' | Out-Host
		if ($LASTEXITCODE -ne 0) { throw 'No se pudo instalar ni actualizar el plugin en Codex/ChatGPT.' }
		Write-Host '[OK] Plugin instalado en Codex/ChatGPT.' -ForegroundColor Green
		return $instaloCli
	}

	function InstalarPluginAntigravity { # Instala el CLI de Antigravity/Gemini si falta e instala o actualiza el plugin desde GitHub.
		$instaloCli = $false
		if (-not (ExisteComando 'agy')) {
			Write-Host 'Instalando el comando de terminal de Antigravity/Gemini...'
			Invoke-RestMethod 'https://antigravity.google/cli/install.ps1' | Invoke-Expression | Out-Host
			ActualizarPath
			if (-not (ExisteComando 'agy')) {
				throw 'Antigravity/Gemini CLI se instaló pero esta ventana todavía no encuentra agy. Abre un PowerShell nuevo y vuelve a correr este instalador.'
			}
			$instaloCli = $true
		} else {
			Write-Host '[OK] Antigravity/Gemini CLI ya está instalado.' -ForegroundColor Green
		}
		Write-Host 'Instalando o actualizando el plugin en Antigravity/Gemini...'
		& agy plugin install $UrlRepositorio | Out-Host
		if ($LASTEXITCODE -ne 0) { throw 'No se pudo instalar el plugin en Antigravity/Gemini.' }
		Write-Host '[OK] Plugin instalado en Antigravity/Gemini.' -ForegroundColor Green
		return $instaloCli
	}

	function InstalarPluginClaude { # Instala el CLI de Claude si falta y registra o actualiza siempre el catalogo y el plugin.
		$instaloCli = $false
		if (-not (ExisteComando 'claude')) {
			Write-Host 'Instalando el comando de terminal de Claude...'
			& npm install -g '@anthropic-ai/claude-code@latest' | Out-Host
			if ($LASTEXITCODE -ne 0) { throw 'No se pudo instalar @anthropic-ai/claude-code.' }
			ActualizarPath
			$instaloCli = $true
		} else {
			Write-Host '[OK] Claude CLI ya está instalado.' -ForegroundColor Green
		}
		$ayudaClaude = (EjecutarSilencioso { & claude plugin --help }) -join "`n"
		if ($LASTEXITCODE -ne 0 -or $ayudaClaude -notmatch 'claude plugin' -or $ayudaClaude -notmatch '\bmarketplace\b') {
			throw 'Tu versión de Claude CLI no soporta plugins. Actualízala con npm install -g @anthropic-ai/claude-code@latest y vuelve a correr este instalador.'
		}
		Write-Host 'Instalando o actualizando el plugin en Claude...'
		$catalogos = (EjecutarSilencioso { & claude plugin marketplace list }) -join "`n"
		if ($catalogos -match '(?m)\btrabajo-agentico\b') {
			& claude plugin marketplace update trabajo-agentico | Out-Host
			if ($LASTEXITCODE -ne 0) { throw 'No se pudo actualizar el catálogo de Trabajo Agéntico en Claude.' }
		} else {
			& claude plugin marketplace add $Repositorio | Out-Host
			if ($LASTEXITCODE -ne 0) { throw 'No se pudo registrar el catálogo de Trabajo Agéntico en Claude.' }
		}
		$listaJson = (EjecutarSilencioso { & claude plugin list --json }) -join "`n"
		$registroUsuario = $null
		if ($listaJson.Trim().StartsWith('[')) {
			$plugins = $listaJson | ConvertFrom-Json # Sin @(...) para que PowerShell 5.1 no envuelva la lista completa como un unico elemento al filtrarla.
			$registroUsuario = @($plugins | Where-Object { $_.id -eq 'trabajo-agentico@trabajo-agentico' -and $_.scope -eq 'user' }) | Select-Object -First 1
		}
		if ($null -ne $registroUsuario) {
			& claude plugin update 'trabajo-agentico@trabajo-agentico' --scope user | Out-Host
			if ($LASTEXITCODE -ne 0) { throw 'No se pudo actualizar el plugin en Claude.' }
			if ($registroUsuario.enabled -eq $false) {
				& claude plugin enable 'trabajo-agentico@trabajo-agentico' --scope user | Out-Host
				if ($LASTEXITCODE -ne 0) { throw 'El plugin se actualizó, pero no se pudo volver a activar en Claude.' }
			}
		} else {
			& claude plugin install 'trabajo-agentico@trabajo-agentico' --scope user | Out-Host
			if ($LASTEXITCODE -ne 0) { throw 'No se pudo instalar el plugin en Claude.' }
		}
		Write-Host '[OK] Plugin instalado en Claude.' -ForegroundColor Green
		return $instaloCli
	}

	$plataformas = PedirPlataformas
	Write-Host ''
	AsegurarDirectivaPowerShell
	$instaloGit = AsegurarGit
	$instaloNode = AsegurarNode
	$instaloBase = $instaloGit -or $instaloNode
	$cliNuevos = @()
	if ($plataformas -contains '1') { if (InstalarPluginCodex) { $cliNuevos += 'codex' } }
	if ($plataformas -contains '2') { if (InstalarPluginAntigravity) { $cliNuevos += 'agy' } }
	if ($plataformas -contains '3') { if (InstalarPluginClaude) { $cliNuevos += 'claude' } }

	Write-Host ''
	Write-Host '=== Instalación completa ===' -ForegroundColor Cyan
	if ($instaloBase) {
		Write-Host '- Si vas a seguir usando comandos en la terminal, abre una ventana nueva de PowerShell.'
	}
	if ($cliNuevos.Count -gt 0) {
		Write-Host "- Abre una vez cada comando recién instalado ($($cliNuevos -join ', ')) para iniciar sesión si todavía no lo has hecho."
	}
	Write-Host '- Siguiente paso: abre tu programa de IA y escribe $trabajo-agentico:trabajo-agentico (en Codex/ChatGPT) o /trabajo-agentico (en Antigravity/Gemini o Claude) para terminar la configuración guiada.'
	Write-Host ''
}
