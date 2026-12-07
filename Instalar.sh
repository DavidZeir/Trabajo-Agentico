#!/usr/bin/env bash
# Instalador automático de Trabajo Agéntico (modo paquete de habilidades) para macOS y Linux.
# Código abierto: revisa todo lo que hace antes de correrlo. Solo instala lo que falte en el computador.

set -euo pipefail

REPOSITORIO="DavidZeir/Trabajo-Agentico" # Repositorio público del paquete de habilidades.
URL_REPOSITORIO="https://github.com/$REPOSITORIO" # Dirección completa para el instalador de Antigravity/Gemini.
SISTEMA="$(uname -s)" # Identifica si corre en macOS (Darwin) o Linux.
NODE_MINIMO=22 # Versión mayor mínima de Node.js compatible con los CLI (incluido Claude) y scripts del método.

existe_comando() { # Comprueba si un programa está disponible en el PATH actual.
	command -v "$1" >/dev/null 2>&1
}

version_mayor_node() { # Devuelve la versión mayor de Node.js instalada o 0 si falta o no responde.
	if ! existe_comando node; then
		printf '0'
		return
	fi
	local mayor
	mayor="$(node -p "process.versions.node.split('.')[0]" 2>/dev/null || true)"
	if [[ "$mayor" =~ ^[0-9]+$ ]]; then
		printf '%s' "$mayor"
	else
		printf '0'
	fi
}

npm_funciona() { # Comprueba que npm responda de verdad.
	existe_comando npm && npm --version >/dev/null 2>&1
}

git_funciona() { # Comprueba que Git responda de verdad (en macOS evita el lanzador vacío de Apple si faltan las herramientas CLT).
	if [[ "$SISTEMA" == "Darwin" ]] && ! xcode-select -p >/dev/null 2>&1; then
		if [[ "$(command -v git 2>/dev/null || true)" == "/usr/bin/git" ]]; then
			return 1
		fi
	fi
	existe_comando git && git --version >/dev/null 2>&1
}

pedir_plataformas() { # Lee la elección desde /dev/tty para que funcione también cuando se ejecuta con curl | bash.
	printf '\n=== Instalador de Trabajo Agéntico ===\n'
	printf 'Solo se instalará lo que falte en tu computador.\n\n'
	printf '¿Qué programas vas a usar? Escribe los números separados por coma (ejemplo: 1 o 1,2):\n'
	printf '  1. Codex/ChatGPT\n'
	printf '  2. Antigravity/Gemini\n'
	printf '  3. Claude\n'
	while true; do
		printf 'Tu elección: '
		IFS= read -r entrada < /dev/tty
		entrada="$(printf '%s' "$entrada" | tr -d '[:space:]')"
		if [[ -n "$entrada" && "$entrada" =~ ^[1-3](,[1-3])*$ ]]; then
			SELECCION=",$entrada,"
			return
		fi
		printf 'Escribe solo números entre 1 y 3 separados por coma (ejemplo: 1 o 1,3).\n'
	done
}

asegurar_git() { # Comprueba que Git funcione y lo instala solo si falta.
	if git_funciona; then
		printf '[OK] Git ya está instalado.\n'
		return
	fi
	if [[ "$SISTEMA" == "Darwin" ]]; then
		if existe_comando brew; then
			printf 'Instalando Git con Homebrew...\n'
			brew install git
		else
			printf 'Falta Git. Se abrirá el instalador de herramientas de línea de comandos de Apple (xcode-select --install)...\n'
			xcode-select --install >/dev/null 2>&1 || true
			printf 'Cuando termine esa ventana, vuelve a correr este instalador.\n' >&2
			exit 1
		fi
	elif [[ "$SISTEMA" == "Linux" ]]; then
		if existe_comando apt-get; then
			printf 'Instalando Git con apt (puede pedir tu contraseña)...\n'
			sudo apt-get update
			sudo apt-get install -y git
		elif existe_comando dnf; then
			printf 'Instalando Git con dnf (puede pedir tu contraseña)...\n'
			sudo dnf install -y git
		elif existe_comando pacman; then
			printf 'Instalando Git con pacman (puede pedir tu contraseña)...\n'
			if ! sudo pacman -S --needed git < /dev/tty; then
				printf 'No se pudo instalar Git sin actualizar el sistema. Corre sudo pacman -Syu git y vuelve a correr este instalador.\n' >&2
				exit 1
			fi
		else
			printf 'Falta Git. Instálalo con el gestor de paquetes de tu distribución y vuelve a correr este instalador.\n' >&2
			exit 1
		fi
	else
		printf 'Sistema no reconocido (%s). Instala Git manualmente y vuelve a correr este instalador.\n' "$SISTEMA" >&2
		exit 1
	fi
	if ! git_funciona; then
		printf 'Git se instaló pero esta terminal todavía no lo encuentra. Abre una terminal nueva y vuelve a correr este instalador.\n' >&2
		exit 1
	fi
	printf '[OK] Git instalado.\n'
}

es_node_gestor_versiones() { # Comprueba si el binario de Node.js pertenece a un gestor de versiones para no mezclarlo con paquetes del sistema.
	local ruta_node="$1"
	{ [[ -n "${NVM_BIN:-}" ]] && [[ "$ruta_node" == "$NVM_BIN/"* ]]; } ||
		{ [[ -n "${FNM_MULTISHELL_PATH:-}" ]] && [[ "$ruta_node" == "$FNM_MULTISHELL_PATH/"* ]]; } ||
		{ [[ -n "${VOLTA_HOME:-}" ]] && [[ "$ruta_node" == "$VOLTA_HOME/"* ]]; } ||
		{ [[ -n "${ASDF_DATA_DIR:-}" ]] && [[ "$ruta_node" == "$ASDF_DATA_DIR/"* ]]; } ||
		[[ "$ruta_node" =~ /\.?(nvm|fnm|fnm_multishells|volta|asdf|mise)/ ]]
}

verificar_npm_en_nodejs_apt() { # Evita instalar el paquete npm en conflicto cuando NodeSource ya incluye /usr/bin/npm dentro de nodejs.
	if existe_comando dpkg && [[ "$(dpkg -S /usr/bin/npm 2>/dev/null || true)" == nodejs:* ]]; then
		if [[ -x "/usr/bin/npm" ]] && /usr/bin/npm --version >/dev/null 2>&1; then
			printf 'Node.js (%s) ya incluye /usr/bin/npm, pero tu terminal ejecuta %s y falla. Quita esa copia o corrige tu PATH y vuelve a correr este instalador.\n' "$(node --version)" "$(command -v npm 2>/dev/null || printf 'npm')" >&2
		else
			printf 'Node.js (%s) ya incluye npm en su paquete nodejs, pero npm no responde. Repara ese paquete y vuelve a correr este instalador.\n' "$(node --version)" >&2
		fi
		exit 1
	fi
}

asegurar_node() { # Comprueba que exista Node.js 22+ y npm funcional; instala solo npm si Node.js del sistema ya cumple el mínimo, o ambos con el gestor del sistema.
	local mayor ruta_node
	mayor="$(version_mayor_node)"
	if (( mayor >= NODE_MINIMO )) && npm_funciona; then
		printf '[OK] Node.js ya está instalado (%s).\n' "$(node --version)"
		return
	fi
	if (( mayor >= NODE_MINIMO )); then
		ruta_node="$(command -v node 2>/dev/null || true)"
		if [[ "$SISTEMA" == "Linux" ]] && [[ "$ruta_node" == "/usr/bin/node" ]]; then
			printf 'Node.js ya cumple el mínimo (%s), pero falta npm.\n' "$(node --version)"
			if existe_comando apt-get; then
				verificar_npm_en_nodejs_apt
				printf 'Instalando npm con apt (puede pedir tu contraseña)...\n'
				sudo apt-get update
				sudo apt-get install -y npm
			elif existe_comando dnf; then
				printf 'Instalando npm con dnf (puede pedir tu contraseña)...\n'
				sudo dnf install -y npm
			elif existe_comando pacman; then
				printf 'Instalando npm con pacman (puede pedir tu contraseña)...\n'
				sudo pacman -S --needed npm < /dev/tty || true
			fi
		else
			printf 'Node.js (%s) está instalado en %s, pero falta npm funcional. Repara o reinstala esa instalación de Node.js y vuelve a correr este instalador.\n' "$(node --version)" "$ruta_node" >&2
			exit 1
		fi
	else
		if (( mayor > 0 )); then
			ruta_node="$(command -v node 2>/dev/null || true)"
			if es_node_gestor_versiones "$ruta_node"; then
				printf 'Se encontró Node.js v%s gestionado por %s, pero se requiere v%s+. Activa Node.js %s+ (se recomienda LTS) en tu gestor de versiones y vuelve a correr este instalador.\n' "$mayor" "$ruta_node" "$NODE_MINIMO" "$NODE_MINIMO" >&2
				exit 1
			fi
			printf 'Se encontró Node.js v%s, pero se requiere v%s o superior.\n' "$mayor" "$NODE_MINIMO"
		fi
		if [[ "$SISTEMA" == "Darwin" ]] && existe_comando brew; then
			printf 'Instalando o actualizando Node.js con Homebrew...\n'
			brew install node || brew upgrade node
		elif [[ "$SISTEMA" == "Linux" ]]; then
			if existe_comando apt-get; then
				printf 'Consultando la versión de Node.js disponible en apt (puede pedir tu contraseña)...\n'
				sudo apt-get update
				local candidata mayor_apt
				candidata="$(LC_ALL=C apt-cache policy nodejs 2>/dev/null | awk '/Candidate:/ {print $2; exit}' || true)"
				mayor_apt="${candidata#*:}"
				mayor_apt="${mayor_apt%%.*}"
				if [[ "$mayor_apt" =~ ^[0-9]+$ ]] && (( mayor_apt >= NODE_MINIMO )); then
					printf 'Instalando Node.js %s con apt...\n' "$mayor_apt"
					sudo apt-get install -y nodejs
					if ! npm_funciona; then
						verificar_npm_en_nodejs_apt
						sudo apt-get install -y npm
					fi
				fi
			elif existe_comando dnf; then
				local candidata_dnf mayor_dnf
				candidata_dnf="$(LC_ALL=C dnf info --available nodejs 2>/dev/null | awk -F': *' '/^Version/ {print $2; exit}' || true)"
				mayor_dnf="${candidata_dnf#*:}"
				mayor_dnf="${mayor_dnf%%.*}"
				if [[ "$mayor_dnf" =~ ^[0-9]+$ ]] && (( mayor_dnf >= NODE_MINIMO )); then
					printf 'Instalando Node.js %s y npm con dnf (puede pedir tu contraseña)...\n' "$mayor_dnf"
					sudo dnf install -y nodejs npm
				fi
			elif existe_comando pacman; then
				printf 'Instalando Node.js y npm con pacman (puede pedir tu contraseña)...\n'
				sudo pacman -S --needed nodejs npm < /dev/tty || true
			fi
		fi
	fi
	if (( $(version_mayor_node) >= NODE_MINIMO )) && npm_funciona; then
		printf '[OK] Node.js instalado (%s).\n' "$(node --version)"
		return
	fi
	if (( $(version_mayor_node) >= NODE_MINIMO )); then
		printf 'Node.js está instalado, pero falta npm funcional. Instala npm con el gestor de paquetes de tu sistema y vuelve a correr este instalador.\n' >&2
		exit 1
	fi
	printf 'Se requiere Node.js %s+ (se recomienda versión LTS). Instálalo desde https://nodejs.org (o con Homebrew/nvm) y vuelve a correr este instalador.\n' "$NODE_MINIMO" >&2
	exit 1
}

perfil_shell() { # Elige el archivo de inicio del shell activo respetando ZDOTDIR en zsh y el orden real de lectura de Bash en macOS y Linux.
	case "${SHELL:-}" in
		*/zsh) printf '%s' "${ZDOTDIR:-$HOME}/.zshrc" ;;
		*/bash)
			if [[ "$SISTEMA" == "Darwin" ]]; then
				if [[ -f "$HOME/.bash_profile" ]]; then
					printf '%s' "$HOME/.bash_profile"
				elif [[ -f "$HOME/.bash_login" ]]; then
					printf '%s' "$HOME/.bash_login"
				elif [[ -f "$HOME/.profile" ]]; then
					printf '%s' "$HOME/.profile"
				else
					printf '%s' "$HOME/.bash_profile"
				fi
			else
				printf '%s' "$HOME/.bashrc"
			fi
			;;
		*)
			if [[ "$SISTEMA" == "Darwin" ]]; then
				printf '%s' "${ZDOTDIR:-$HOME}/.zshrc"
			else
				printf '%s' "$HOME/.profile"
			fi
			;;
	esac
}

es_gestor_shims() { # Detecta si el Node.js activo lo gestiona asdf, mise o Volta para no fijar una versión concreta al inicio del PATH.
	local ruta_node
	ruta_node="$(command -v node 2>/dev/null || true)"
	{ [[ -n "${ASDF_DATA_DIR:-}" ]] && [[ "$ruta_node" == "$ASDF_DATA_DIR/"* ]]; } ||
		{ [[ -n "${MISE_DATA_DIR:-}" ]] && [[ "$ruta_node" == "$MISE_DATA_DIR/"* ]]; } ||
		{ [[ -n "${VOLTA_HOME:-}" ]] && [[ "$ruta_node" == "$VOLTA_HOME/"* ]]; } ||
		[[ "$ruta_node" =~ /\.?(asdf|mise|volta)/ ]]
}

actualizar_shims_si_aplica() { # Regenera los shims de asdf o mise tras instalar un paquete global de npm sin alterar el PATH del perfil.
	local ruta_node
	ruta_node="$(command -v node 2>/dev/null || true)"
	if { { [[ -n "${ASDF_DATA_DIR:-}" ]] && [[ "$ruta_node" == "$ASDF_DATA_DIR/"* ]]; } || [[ "$ruta_node" =~ /\.?asdf/ ]]; } && existe_comando asdf; then
		asdf reshim nodejs
	elif { { [[ -n "${MISE_DATA_DIR:-}" ]] && [[ "$ruta_node" == "$MISE_DATA_DIR/"* ]]; } || [[ "$ruta_node" =~ /\.?mise/ ]]; } && existe_comando mise; then
		mise reshim
	fi
}

esta_en_path() { # Compara por ruta real (cd -P) para reconocer enlaces como los de fnm y evitar fijar una versión de Node en el perfil.
	local objetivo="$1"
	if [[ ":$PATH:" == *":$objetivo:"* ]]; then
		return 0
	fi
	local objetivo_real entrada entrada_real
	objetivo_real="$(cd -P "$objetivo" 2>/dev/null && pwd || printf '%s' "$objetivo")"
	local IFS=':'
	for entrada in $PATH; do
		[[ -d "$entrada" ]] || continue
		entrada_real="$(cd -P "$entrada" 2>/dev/null && pwd || true)"
		if [[ -n "$entrada_real" && "$entrada_real" == "$objetivo_real" ]]; then
			return 0
		fi
	done
	return 1
}

asegurar_permisos_npm() { # Configura ~/.npm-global si el prefijo global pertenece a root y garantiza que su carpeta bin esté disponible sin romper la prioridad de asdf ni mise.
	if es_gestor_shims; then
		return
	fi
	local prefijo
	prefijo="$(npm prefix -g 2>/dev/null || true)"
	if [[ -z "$prefijo" ]] || [[ ! -w "$prefijo" ]] || { [[ -e "$prefijo/lib/node_modules" ]] && [[ ! -w "$prefijo/lib/node_modules" ]]; }; then
		prefijo="$HOME/.npm-global"
		mkdir -p "$prefijo/bin"
		npm config set prefix "$prefijo"
		printf '[OK] Se configuró %s para instalar paquetes globales de npm sin permisos de administrador.\n' "$prefijo"
	fi
	local carpeta_bin="$prefijo/bin"
	mkdir -p "$carpeta_bin"
	if ! esta_en_path "$carpeta_bin"; then
		export PATH="$carpeta_bin:$PATH"
		if [[ "${SHELL:-}" == */fish ]] && existe_comando fish; then
			if fish -c "fish_add_path '$carpeta_bin'" >/dev/null 2>&1; then
				RUTA_ACTUALIZADA=1
			fi
		else
			local perfil
			perfil="$(perfil_shell)"
			local linea="export PATH=\"$carpeta_bin:\$PATH\""
			if [[ ! -f "$perfil" ]] || ! grep -Fq "$carpeta_bin" "$perfil"; then
				printf '\n%s\n' "$linea" >> "$perfil"
				RUTA_ACTUALIZADA=1
			fi
		fi
	fi
}

instalar_plugin_codex() { # Instala el CLI de Codex/ChatGPT si falta o su shim no responde y registra o actualiza siempre el catálogo y el plugin.
	if ! (existe_comando codex && codex --version >/dev/null 2>&1); then
		asegurar_permisos_npm
	fi
	if ! (existe_comando codex && codex --version >/dev/null 2>&1); then
		printf 'Instalando el comando de terminal de Codex/ChatGPT...\n'
		npm install -g @openai/codex@latest
		actualizar_shims_si_aplica
		CLI_NUEVOS+=("codex")
	else
		printf '[OK] Codex/ChatGPT CLI ya está instalado.\n'
	fi
	local ayuda_codex version_codex codex_compatible
	ayuda_codex="$(codex plugin --help 2>&1 || true)"
	version_codex="$(codex --version 2>&1 || true)"
	codex_compatible=0
	if [[ "$version_codex" =~ ([0-9]+)\.([0-9]+)\.[0-9]+ ]]; then
		if (( BASH_REMATCH[1] > 0 || BASH_REMATCH[2] >= 142 )); then
			codex_compatible=1 # El catálogo en raíz (source.path "./") exige Codex 0.142.0 o superior.
		fi
	fi
	if (( codex_compatible == 0 )) || [[ "$ayuda_codex" != *"codex plugin"* ]] || [[ "$ayuda_codex" != *"marketplace"* ]]; then
		printf 'Tu versión de Codex/ChatGPT CLI es anterior a 0.142.0 o no soporta este formato de plugin. Actualízala con npm install -g @openai/codex@latest y vuelve a correr este instalador.\n' >&2
		exit 1
	fi
	printf 'Instalando o actualizando el plugin en Codex/ChatGPT...\n'
	local catalogos_codex
	if ! catalogos_codex="$(codex plugin marketplace list)"; then
		printf 'No se pudo consultar los catálogos de Codex/ChatGPT.\n' >&2
		exit 1
	fi
	if printf '%s\n' "$catalogos_codex" | grep -Eq '^trabajo-agentico([[:space:]]|$)'; then
		codex plugin marketplace upgrade trabajo-agentico
	else
		codex plugin marketplace add "$REPOSITORIO"
	fi
	codex plugin add trabajo-agentico@trabajo-agentico
	printf '[OK] Plugin instalado en Codex/ChatGPT.\n'
}

instalar_plugin_antigravity() { # Instala el CLI de Antigravity/Gemini si falta e instala o actualiza el plugin desde GitHub.
	local comando_agy="agy"
	if ! existe_comando agy; then
		if [[ -x "$HOME/.local/bin/agy" ]] && "$HOME/.local/bin/agy" --version >/dev/null 2>&1; then
			comando_agy="$HOME/.local/bin/agy"
			CLI_FUERA_PATH+=("$HOME/.local/bin (agy)")
		elif [[ -x "$HOME/.antigravity/bin/agy" ]] && "$HOME/.antigravity/bin/agy" --version >/dev/null 2>&1; then
			comando_agy="$HOME/.antigravity/bin/agy"
			CLI_FUERA_PATH+=("$HOME/.antigravity/bin (agy)")
		fi
	fi
	if [[ "$comando_agy" == "agy" ]] && ! existe_comando agy; then
		printf 'Instalando el comando de terminal de Antigravity/Gemini...\n'
		curl -fsSL https://antigravity.google/cli/install.sh | bash
		if ! existe_comando agy; then
			export PATH="$HOME/.local/bin:$HOME/.antigravity/bin:$PATH"
			RUTA_ACTUALIZADA=1
		fi
		if ! existe_comando agy; then
			printf 'Antigravity/Gemini CLI se instaló pero esta terminal todavía no encuentra agy. Abre una terminal nueva y vuelve a correr este instalador.\n' >&2
			exit 1
		fi
		CLI_NUEVOS+=("$(command -v agy)")
	else
		printf '[OK] Antigravity/Gemini CLI ya está instalado (%s).\n' "$comando_agy"
	fi
	printf 'Instalando o actualizando el plugin en Antigravity/Gemini...\n'
	"$comando_agy" plugin install "$URL_REPOSITORIO"
	printf '[OK] Plugin instalado en Antigravity/Gemini.\n'
}

instalar_plugin_claude() { # Instala el CLI de Claude si falta o su shim no responde y registra o actualiza siempre el catálogo y el plugin.
	local comando_claude="claude"
	if ! (existe_comando claude && claude --version >/dev/null 2>&1); then
		if [[ -x "$HOME/.local/bin/claude" ]] && "$HOME/.local/bin/claude" --version >/dev/null 2>&1; then
			comando_claude="$HOME/.local/bin/claude" # Reutiliza la instalación nativa oficial de Claude aunque ~/.local/bin no esté en PATH.
			CLI_FUERA_PATH+=("$HOME/.local/bin (claude)")
		else
			asegurar_permisos_npm
		fi
	fi
	if [[ "$comando_claude" == "claude" ]] && ! (existe_comando claude && claude --version >/dev/null 2>&1); then
		printf 'Instalando el comando de terminal de Claude...\n'
		npm install -g @anthropic-ai/claude-code@latest
		actualizar_shims_si_aplica
		CLI_NUEVOS+=("claude")
	else
		printf '[OK] Claude CLI ya está instalado (%s).\n' "$comando_claude"
	fi
	local ayuda_claude
	ayuda_claude="$("$comando_claude" plugin --help 2>&1 || true)"
	if [[ "$ayuda_claude" != *"claude plugin"* ]] || [[ "$ayuda_claude" != *"marketplace"* ]]; then
		if [[ "$comando_claude" == "$HOME/.local/bin/claude" ]] || [[ "$(command -v claude 2>/dev/null || true)" == "$HOME/.local/bin/claude" ]]; then
			printf 'Tu versión de Claude CLI no soporta plugins. Actualízala con %s update y vuelve a correr este instalador.\n' "$comando_claude" >&2
		else
			printf 'Tu versión de Claude CLI no soporta plugins. Actualízala con npm install -g @anthropic-ai/claude-code@latest y vuelve a correr este instalador.\n' >&2
		fi
		exit 1
	fi
	printf 'Instalando o actualizando el plugin en Claude...\n'
	local catalogos_claude
	if ! catalogos_claude="$("$comando_claude" plugin marketplace list)"; then
		printf 'No se pudo consultar los catálogos de Claude.\n' >&2
		exit 1
	fi
	if printf '%s\n' "$catalogos_claude" | grep -Eq '(^|[[:space:]])trabajo-agentico([[:space:]]|$)'; then
		"$comando_claude" plugin marketplace update trabajo-agentico
	else
		"$comando_claude" plugin marketplace add "$REPOSITORIO"
	fi
	local salida_lista_claude estado_claude
	if ! salida_lista_claude="$("$comando_claude" plugin list --json)"; then
		printf 'No se pudo consultar la lista de plugins de Claude.\n' >&2
		exit 1
	fi
	if ! estado_claude="$(printf '%s' "$salida_lista_claude" | node -e "const d = JSON.parse(require('fs').readFileSync(0,'utf8')); if (!Array.isArray(d)) process.exit(1); const p = d.find(x => x.id === 'trabajo-agentico@trabajo-agentico' && x.scope === 'user'); console.log(!p ? 'ausente' : (p.enabled === false ? 'desactivado' : 'activo'));")"; then
		printf 'Claude devolvió una respuesta inesperada al listar plugins:\n%s\n' "$salida_lista_claude" >&2
		exit 1
	fi
	if [[ "$estado_claude" == "ausente" ]]; then
		"$comando_claude" plugin install trabajo-agentico@trabajo-agentico --scope user
	else
		"$comando_claude" plugin update trabajo-agentico@trabajo-agentico --scope user
		if [[ "$estado_claude" == "desactivado" ]]; then
			"$comando_claude" plugin enable trabajo-agentico@trabajo-agentico --scope user
		fi
	fi
	printf '[OK] Plugin instalado en Claude.\n'
}

SELECCION=""
CLI_NUEVOS=()
CLI_FUERA_PATH=()
RUTA_ACTUALIZADA=0

pedir_plataformas
printf '\n'
asegurar_git
asegurar_node

if [[ "$SELECCION" == *",1,"* ]]; then instalar_plugin_codex; fi
if [[ "$SELECCION" == *",2,"* ]]; then instalar_plugin_antigravity; fi
if [[ "$SELECCION" == *",3,"* ]]; then instalar_plugin_claude; fi

printf '\n=== Instalación completa ===\n'
if (( RUTA_ACTUALIZADA == 1 )); then
	printf -- '- Abre una terminal nueva para que los comandos globales recién instalados estén disponibles en tu PATH.\n'
fi
if (( ${#CLI_FUERA_PATH[@]} > 0 )); then
	printf -- '- Agrega a tu PATH las carpetas donde ya estaban instalados estos comandos y comprueba con --version que respondan: %s.\n' "${CLI_FUERA_PATH[*]}"
fi
if (( ${#CLI_NUEVOS[@]} > 0 )); then
	printf -- '- Abre una vez cada comando recién instalado (%s) para iniciar sesión si todavía no lo has hecho.\n' "${CLI_NUEVOS[*]}"
fi
printf -- '- Siguiente paso: abre tu programa de IA y escribe $trabajo-agentico:trabajo-agentico (en Codex/ChatGPT) o /trabajo-agentico (en Antigravity/Gemini o Claude) para terminar la configuración guiada.\n\n'
