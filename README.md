# SavageX Apostas — Página web

Aplicación web de la comunidad de Free Fire, desarrollada con TanStack Start, React y Tailwind CSS.

## Estructura

```text
src/
  routes/           Páginas de inicio, en vivo y rankings, y layout raíz
  components/       Componentes del sitio
    layout/          Cabecera y pie de página
    competition/     Tarjetas de partidas
    ui/             Componentes reutilizables de interfaz
  config/            Configuración del enlace de Discord
  data/              Datos de ejemplo de partidas y jugadores
  hooks/            Hooks de React
  lib/              Utilidades y manejo de errores
  styles.css        Estilos y tema
  router.tsx        Configuración del enrutador
  routeTree.gen.ts  Árbol de rutas generado automáticamente
  start.ts          Middleware de TanStack Start
  server.ts         Entrada del servidor
docs/rutas.md       Convenciones de rutas originales
```

## Ejecutar localmente

Desde esta carpeta, con Bun instalado:

```sh
bun install --frozen-lockfile
bun run dev
```

Para comprobar tipos y compilar:

```sh
bun run typecheck
bun run build
```

También se puede usar `npm install --legacy-peer-deps` y `npm run dev` con una versión de Node compatible con Vite. Se usa esa opción para evitar un error de resolución de npm 10 con estas dependencias.

## Transcripciones

El bot registra los mensajes de las partidas nuevas y guarda el historial al finalizar. El enlace aparece en el canal de registros configurado con `/configurar`. La página muestra los mensajes, embeds, componentes, participantes y filtros de búsqueda.

En desarrollo, inicia el bot y la web. La web usa la conexión PostgreSQL del `.env` del bot si no tiene una propia. Los enlaces locales apuntan a `http://127.0.0.1:8080` y solo funcionan en el equipo que ejecuta la web.

Para publicar en Vercel o Netlify, configura `SAVAGEX_TRANSCRIPT_DATABASE_URL` como secreto del servidor web con la conexión PostgreSQL de Supabase. Configura `SAVAGEX_TRANSCRIPT_BASE_URL` en el bot con la URL pública de la web y reinícialo. Los enlaces ya enviados conservan su dirección anterior. Usa una conexión de lectura con permisos sobre `matches` y las tablas `match_transcripts`, `match_transcript_messages` y `match_transcript_assets`.

Cada enlace contiene un token aleatorio. Cualquier persona que tenga el enlace puede leer la transcripción. Compártelo solo con quienes deban verla. Los datos numéricos de sala y la tarjeta de credenciales se omiten. Los archivos multimedia admitidos se guardan hasta 8 MB por archivo y 32 MB por partida. Los mensajes eliminados antes de que el bot los registrara no se pueden recuperar.

## Publicar en Netlify

1. Sube el código a un repositorio Git privado. Verifica que `.env`, credenciales, `node_modules` y datos locales no estén incluidos.
2. En Netlify, elige **Add new project → Import a Git repository**. Si el repositorio contiene el bot y la web, configura **Base directory** como `SavageX Apostas/pagina`. Si subes solo `pagina`, deja la base en la raíz.
3. Usa `npm run build` como comando y `dist` como directorio de publicación. El archivo `netlify.toml` ya incluye estos valores. Netlify detecta `NETLIFY=true` y la compilación genera la función de servidor de Nitro.
4. En **Environment variables**, configura los valores indicados abajo para el entorno de producción y el ámbito de Functions. Nunca publiques secretos en Git.
5. Publica y registra en Discord Developer Portal, en OAuth2, el callback exacto `https://TU-SITIO.netlify.app/auth/discord/callback`. Configura la misma URL en `DISCORD_REDIRECT_URI` y vuelve a desplegar.
6. En el `.env` del bot configura `SAVAGEX_TRANSCRIPT_BASE_URL=https://TU-SITIO.netlify.app` y reinicia el bot. Los enlaces antiguos conservan su dirección anterior.

Variables de la web:

- `DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET` si tu aplicación OAuth es confidencial, y `AUTH_SESSION_SECRET` con un secreto aleatorio de 32 bytes o más.
- `DISCORD_REDIRECT_URI` con la URL HTTPS del paso 5.
- `SAVAGEX_TRANSCRIPT_DATABASE_URL` con una conexión PostgreSQL TLS de solo lectura a las tablas de transcripciones y partidas.
- `DISCORD_GUILD_ID` y `DISCORD_BOT_TOKEN` si necesitas consultar membresía y añadir usuarios al servidor.
- `SAVAGEX_BOT_API_URL` con la URL HTTPS del proxy del bot y `SAVAGEX_API_KEY` con la misma clave aleatoria configurada en el `.env` del bot. Genera claves distintas para la sesión y la API con `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))`.

Netlify no puede acceder al `127.0.0.1` de tu PC. Para mostrar actividad y rankings reales, aloja el bot en un servidor o configura un proxy HTTPS o un túnel permanente hacia su API local. En Cloudflare Tunnel, apunta el servicio a `http://127.0.0.1:3210` y configura el encabezado HTTP Host de origen como `localhost`. Mantén la clave de API activa, limita las rutas del proxy a la API y aplica límites de tráfico en el proxy. El bot debe permanecer encendido. La web rechaza API remotas sin HTTPS o sin clave.

Los límites de solicitudes de la aplicación son locales a cada instancia y dependen de que el servidor facilite la IP. En producción configura además límites y protección de tráfico en el proveedor. Los enlaces de transcripción son credenciales de acceso: evita registrar sus parámetros en herramientas de analítica y registros de proxy.

## Datos actuales

Las páginas de actividad y rankings consultan la API local del bot. El enlace de Discord se configura en `src/config/community.ts`.

El archivo `src/routeTree.gen.ts` se genera mediante TanStack Router. Las reglas originales del proyecto conectado a Lovable se conservan en `AGENTS.md`.
