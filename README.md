# Videos de Motivación · «Nadie viene a salvarte»

Short vertical (1080×1920, 30 fps, ~58 s) hecho **100 % con código**: Remotion + React + Three.js.
Un personaje 2D plano de dibujo animado —pelo castaño, camiseta negra, pantalón corto vaquero y
zapatillas blancas— espera sentado a que llegue «su momento»… mientras las tarjetas de lo que
espera se tachan una a una. La disciplina no es fuerza: es constancia. No necesitas sentirte listo;
necesitas empezar. Porque **nadie viene a salvarte**, y ese es tu mayor poder.

Pieza de estreno de **Videos de Motivación**, con identidad propia (`Videos de Motivación` ·
`proyecto-studio.com`) y sin marcas de agua, logotipos ni elementos de TikTok.

## Vista rápida

| | |
|---|---|
| Composición Remotion | `motivacion-short` (1080×1920 · 30 fps · 1735 frames · 57,8 s) |
| Vídeo final | `entrega/motivacion-short.mp4` |
| Póster | `entrega/poster.jpg` |
| Subtítulos | `entrega/motivacion-short.srt` (fuente: `out/motivacion-short.srt`) |
| Guion y timecodes | `guion.md` (se regenera desde `scripts/build_audio.py`) |
| Copia ligera (Telegram) | `entrega/motivacion-short-telegram.mp4` (720×1280, no versionada) |

## Tecnologías

- **Remotion 4.0.550** (`remotion`, `@remotion/cli`, `@remotion/three`) — timeline, composición y render.
- **Three.js 0.170 + React Three Fiber 8.18 + Drei 9.122** — escenas 3D dentro de `<ThreeCanvas>`.
- **React 18.3 + TypeScript 5.9** — rig del personaje 2D, props 3D, escenas y capas de infografía 2D.
- **Python 3.12** (`edge-tts`, `numpy`) + **FFmpeg** — voz, música original, SFX y mezcla.
- **GitHub Actions** — render automático con `--gl=swangle`, póster, SRT, artefacto y aviso opcional por Telegram.
- **Sin Blender ni vídeos de stock**: personajes y props se modelan con primitivas 3D; la música y los efectos se sintetizan con `numpy`.

## Estructura

```
scripts/build_audio.py        guion → TTS (edge-tts) → música/SFX (numpy) → master.wav + timeline.json + SRT + guion
src/index.ts                  registerRoot
src/Root.tsx                  <Composition id="motivacion-short"> leyendo src/timeline.json
src/Short.tsx                 <Sequence> por plano (3D + HUD + post) + marca + subtítulos + audio
src/timeline.ts / .json       tiempos, frases, subtítulos y SFX (fuente de verdad)
src/theme.ts                  paleta, gradientes, tipografías y helpers (seg, ease, lerp…)
src/Fuentes.tsx               carga local de Bebas Neue y Nunito con delayRender
src/escenas/base3d.tsx        contexto por plano (Ctx), cámara, luces y encuadres por tipo de plano
src/escenas/Stickman.tsx      rig y dibujo 2D del personaje: poses, caminar, idle, codo en el plano, paleta y mezcla de poses
src/escenas/Props.tsx         suelo, sombras, halos, partículas, puerta, pesa, reloj, libro y teléfono
src/escenas/Escena3D.tsx      fondo/rayos/atmósfera por plano + ThreeCanvas + escena que toque
src/escenas/EscenasA/B/C.tsx  puesta en escena 3D de los 20 planos
src/escenas/HudComun.tsx      primitivas de infografía: tarjetas, títulos, tachado, checks, barras, cifras
src/escenas/HudA/B/C.tsx      HUD 2D de cada plano (tarjetas, contadores, medidores, cierre de marca)
src/escenas/Hud.tsx           switch por tipo de plano
src/escenas/Marca.tsx         cinta superior «Videos de Motivación» (todos los planos menos el cierre)
src/escenas/Subtitulos.tsx    subtítulos con énfasis en oro, sincronizados con los beats
src/escenas/PostFx.tsx        viñeta, grano animado y flash de corte
public/fonts/                 Bebas Neue (títulos) y Nunito 700/800/900 (cuerpo)
public/textures/grain.png     grano de película
public/audio/master.wav       mezcla final versionada (el render en CI no depende de la red)
out/                          SRT y guion versionados; stems, pruebas y renders ignorados
entrega/                      vídeo final, póster y subtítulos listos para publicar
```

## Cómo regenerar el audio y el timeline

Requisitos: Python 3.12 con `edge-tts` y `numpy`, y `ffmpeg` en el PATH.

```bash
python -m pip install edge-tts numpy
npm run audio          # usa la caché de voces en public/audio/beats/*.mp3
npm run audio:force    # vuelve a sintetizar todas las voces con edge-tts
```

El script mide la duración real de cada frase y reconstruye `src/timeline.json`,
`public/audio/master.wav`, `out/motivacion-short.srt` y `guion.md`.
Si cambias el texto de una frase o añades planos, edita `GUION` y `PLAN` en
`scripts/build_audio.py` y vuelve a ejecutar `npm run audio`.

- **Voz única**: `es-MX-JorgeNeural` (rate `+6%`, pitch `-4 Hz`).
- **Música original** (90 BPM, Dm–Bb–F–C): pads cálidos, bajo, arpegio y percusión que crece por secciones
  (intro contenida → build en la comparativa → breakdown en la caída → clímax desde «levanta» hasta el cierre).
- **SFX sintetizados**: whooshes de corte, pops, ticks de tiempo, impactos, risers, pasos, ding, ring y sparkles.
- **Mezcla**: voz centrada, música y efectos por debajo, limitador `tanh` suave; máster 48 kHz estéreo.

## Cómo renderizar

```bash
npm install --legacy-peer-deps
npm run dev            # Remotion Studio: previsualizar y editar en caliente
npm run render         # 1080×1920 con swangle → out/motivacion-short.mp4
npm run bundle         # empaqueta el proyecto en out/bundle (evita re-bundle en cada prueba)
npm run render:angle   # render local con ANGLE usando out/bundle → out/motivacion-short.mp4
npm run poster         # still del frame 980 → out/poster.jpg
```

En Windows sin GPU dedicada conviene `--gl=angle` (usa D3D11/ANGLE y va bastante más rápido que
`swangle` en esta máquina): el render completo a 1080×1920 con `--concurrency=2` tarda ~25–30 min.
En GitHub Actions (Linux sin GPU) se usa `swangle`, que tarda ~10–12 min.

## Cómo funciona la animación

- **20 planos** con cortes secos, cada uno en su propio `<Sequence>`, con ligero *push-in* de cámara.
- **Personaje 2D**: dibujo plano de estilo cartoon (cabeza con orejas, flequillo castaño, cejas, ojos
  con brillo, rubor y sonrisa; camiseta negra de manga corta con bajo recto; pantalón corto vaquero
  azul; extremidades finas y zapatillas blancas con suela), con contorno oscuro y un halo claro de
  silueta para que la camiseta se despegue del fondo. Sin volumen ni cuello y siempre de frente a
  cámara (billboard); poses sentado, de pie, firme, de rodillas, héroe, señalar y caminar; los codos
  flexionan dentro del plano; respiración, balanceo y mezcla suave entre poses (`mixPose`).
  Una paleta fija (`paletaDe`) tiñe el dibujo según la luz del plano y lo dora en el clímax.
- **Escenarios y props low-poly**: escaleras doradas, puerta que se abre al caminar, pesa tachada,
  reloj, libro y teléfono con llamada entrante; halos, sombras, partículas y haces de luz.
- **Infografías 2D**: tarjetas de «lo que estás esperando» que se tachan con sello «NO EXISTE»,
  contador de días, comparativa TÚ / QUIEN SE ATREVIÓ, medidores MOTIVACIÓN vs DISCIPLINA,
  contador de acción, fila DÍA 1…DÍA 5, medidor GANAS 0 %, checklist 01·02·03 y cierre de marca.
- **Subtítulos**: tercio inferior, blancos con énfasis en oro, sincronizados con los beats de la voz;
  el plano final no lleva subtítulo porque el texto vive en el HUD («EMPIEZA HOY.»).
- **Post**: viñeta radial, grano animado (`grain.png`) y flash cálido de corte.
- **Paleta**: fondo `#06070b`, blanco cálido `#f7f2e8`, oro `#ffc24a`, rojo `#ff5c52`,
  azul `#8fb7ff` y teal `#6ee7d0`.

## GitHub Actions

`.github/workflows/render.yml` se ejecuta en cada push a `main` o a mano
(*Actions → Render short → Run workflow*):

1. Instala dependencias, comprueba tipos (`tsc --noEmit`) y asegura el navegador de Remotion.
2. Renderiza `motivacion-short` a 1080×1920 con `--gl=swangle` (~10–12 min).
3. Genera el póster (frame 980) y copia el SRT a `entrega/`.
4. Sube el artefacto `motivacion-short` (vídeo, póster y SRT).
5. Opcional: si defines los secretos `TELEGRAM_BOT_TOKEN` y `TELEGRAM_CHAT_ID`, crea una copia
   ligera de 720×1280 (la API de bots de Telegram solo admite 50 MB) y la envía al chat con la
   miniatura del póster.

### Enviar a Telegram

El paso de Telegram se omite si el repositorio no tiene los secretos. Para activarlo:

1. **Settings → Secrets and variables → Actions → New repository secret**.
2. Crea `TELEGRAM_BOT_TOKEN` con el token de tu bot (BotFather) y `TELEGRAM_CHAT_ID` con tu chat.
3. Ejecuta el workflow a mano (*Actions → Render short → Run workflow*) o haz un push a `main`.

> Los secretos no viajan de un repositorio a otro: hay que añadirlos en este repo nuevo.

El vídeo final de `entrega/` no se puede enviar con la API de bots; el workflow genera
`out/telegram.mp4` a 720×1280 (varios MB), con el póster como miniatura.
Para enviarlo desde tu PC con un token local:

```powershell
curl.exe -X POST "https://api.telegram.org/bot$env:TELEGRAM_BOT_TOKEN/sendVideo" `
  -F "chat_id=$env:TELEGRAM_CHAT_ID" `
  -F "video=@entrega/motivacion-short-telegram.mp4" `
  -F "caption=🎬 Nadie viene a salvarte · Videos de Motivación" `
  -F "supports_streaming=true" -F "duration=58" -F "thumbnail=@entrega/poster.jpg"
```

## Créditos

- Tipografías: **Bebas Neue** (títulos) y **Nunito** (cuerpo), Google Fonts, SIL Open Font License.
- Voz: Microsoft Edge TTS vía `edge-tts`.
- Música y efectos: síntesis original con `numpy`.
- Personajes, escenarios, infografías y montaje: código propio con Remotion + Three.js.
