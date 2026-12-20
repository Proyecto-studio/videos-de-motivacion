# -*- coding: utf-8 -*-
"""
Genera la voz (edge-tts), la música, los efectos de sonido y el timeline
del short "Nadie viene a salvarte" · Videos de Motivación (Remotion + Three.js).

Uso:
    python scripts/build_audio.py            # usa la caché de voces
    python scripts/build_audio.py --force    # vuelve a generar las voces

Salidas:
    public/audio/master.wav        mezcla final (voz + música + SFX), 48 kHz estéreo
    public/audio/beats/*.mp3       caché de voces por frase
    out/master.wav, out/voz.wav, out/musica.wav   stems y copia de la mezcla
    out/motivacion-short.srt
    out/guion.md
    guion.md
    src/timeline.json              fuente de verdad de tiempos para Remotion
"""

import argparse
import asyncio
import json
import math
import re
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

try:
    import edge_tts
except ImportError:
    sys.exit("Falta edge-tts:  python -m pip install edge-tts numpy")

ROOT = Path(__file__).resolve().parents[1]
PUB = ROOT / "public" / "audio"
BEATS = PUB / "beats"
OUT = ROOT / "out"
for d in (PUB, BEATS, OUT):
    d.mkdir(parents=True, exist_ok=True)

FPS = 30
W, H = 1080, 1920
SR = 48000
MARCA = "proyecto-studio.com"
SLUG = "motivacion-short"

# ---------------------------------------------------------------------------
# Voz
# ---------------------------------------------------------------------------
VOZ = {"voice": "es-MX-JorgeNeural", "rate": "+6%", "pitch": "-4Hz"}

# ---------------------------------------------------------------------------
# Guion. Los asteriscos *...* marcan palabras que se resaltan en subtítulos;
# nunca se envían al TTS ni al SRT.
# (id, texto con énfasis, tipo de plano, opciones)
# ---------------------------------------------------------------------------
GUION = [
    ("g01", "Nadie viene a *salvarte*.", "gancho", {"lead": 0.45, "tail": 0.55}),
    ("g02a", "Ni el *momento perfecto*.", "espera", {"indice": 0, "lead": 0.28, "tail": 0.28}),
    ("g02b", "Ni la *motivación*.", "espera", {"indice": 1, "lead": 0.22, "tail": 0.24}),
    ("g02c", "Ni esa *señal* que sigues esperando.", "espera", {"indice": 2, "lead": 0.25, "tail": 0.58}),
    ("g03", "Mientras tanto, la vida *no se detiene*.", "tiempo", {"lead": 0.30, "tail": 0.42}),
    ("g04", "Cada día que dudas, es un día que le regalas a quien *sí se atrevió*.", "comparativa", {"lead": 0.36, "tail": 0.48}),
    ("g05", "La disciplina *no es fuerza*.", "disciplina", {"lead": 0.30, "tail": 0.40}),
    ("g06", "Es la *decisión* que tomas cuando las ganas ya se fueron.", "ganas", {"lead": 0.30, "tail": 0.42}),
    ("g07", "No necesitas *sentirte listo*.", "listo", {"lead": 0.30, "tail": 0.42}),
    ("g08", "Necesitas *empezar* antes de estarlo.", "empezar", {"lead": 0.28, "tail": 0.42}),
    ("g09a", "*Cinco minutos*.", "paso", {"indice": 0, "lead": 0.22, "tail": 0.24}),
    ("g09b", "*Una página*.", "paso", {"indice": 1, "lead": 0.20, "tail": 0.24}),
    ("g09c", "*Una llamada*.", "paso", {"indice": 2, "lead": 0.20, "tail": 0.40}),
    ("g10", "Así se construye: un paso pequeño, *todos los días*.", "escalera", {"lead": 0.32, "tail": 0.48}),
    ("g11", "Vas a fallar. Vas a querer *rendirte*.", "caida", {"lead": 0.32, "tail": 0.55}),
    ("g12", "Pero rendirte hoy es robarle el futuro a quien *podrías llegar a ser*.", "futuro", {"lead": 0.35, "tail": 0.52}),
    ("g13", "Levanta la cabeza. Sacúdete el polvo. *Da el siguiente paso*.", "levanta", {"lead": 0.35, "tail": 0.48}),
    ("g14", "Porque nadie viene a *salvarte*...", "poder1", {"lead": 0.32, "tail": 0.42}),
    ("g15", "...y ese es tu *mayor poder*.", "poder2", {"lead": 0.40, "tail": 0.95}),
    ("g16", "*Empieza hoy*.", "final", {"lead": 0.45, "tail": 4.20}),
]

TEXTOS = {b[0]: b[1] for b in GUION}
TIPOS = {b[0]: b[2] for b in GUION}
EXTRAS = {b[0]: b[3] for b in GUION}

LIMPIAR = re.compile(r"\*")

# ---------------------------------------------------------------------------
# TTS
# ---------------------------------------------------------------------------
def synth_beat(bid: str, text: str, force: bool) -> Path:
    mp3 = BEATS / f"{bid}.mp3"
    if mp3.exists() and not force:
        return mp3
    limpio = LIMPIAR.sub("", text)

    async def run():
        for attempt in range(5):
            try:
                c = edge_tts.Communicate(limpio, VOZ["voice"], rate=VOZ["rate"], pitch=VOZ["pitch"])
                await c.save(str(mp3))
                return
            except Exception as exc:  # noqa: BLE001
                print(f"  reintento {attempt + 1}/5 {bid}: {exc}")
                await asyncio.sleep(2.5)
        raise RuntimeError(f"No se pudo generar {bid}")

    print(f"  voz {bid}: {limpio[:64]}...")
    asyncio.run(run())
    return mp3


def decode(path: Path, sr: int = SR) -> np.ndarray:
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"],
        capture_output=True, check=True,
    ).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def normalize(x: np.ndarray, rms_db: float = -17.0, peak: float = 0.92) -> np.ndarray:
    x = x - float(np.mean(x))
    rms = float(np.sqrt(np.mean(x ** 2) + 1e-12))
    x = x * (10 ** (rms_db / 20) / rms)
    m = float(np.max(np.abs(x)) + 1e-9)
    if m > peak:
        x = x * (peak / m)
    return x.astype(np.float32)


def load_voice(bid: str) -> np.ndarray:
    x = decode(BEATS / f"{bid}.mp3").astype(np.float32)
    env = np.abs(x)
    idx = np.where(env > 0.01)[0]
    if len(idx):
        x = x[max(0, idx[0] - 500): min(len(x), idx[-1] + 2200)]
    # Respiración/pegado suave en los extremos para evitar clics
    fade = min(int(0.012 * SR), len(x) // 4)
    if fade > 0:
        x[:fade] *= np.linspace(0, 1, fade, dtype=np.float32)
        x[-fade:] *= np.linspace(1, 0, fade, dtype=np.float32)
    return normalize(x)


# ---------------------------------------------------------------------------
# Timeline
# ---------------------------------------------------------------------------
def build_timeline(durations: dict) -> dict:
    shots = []
    beats_out = []
    sfx = []
    cur = 0

    for i, (bid, display, tipo, extra) in enumerate(GUION):
        d = durations[bid]
        lead = float(extra.get("lead", 0.28))
        tail = float(extra.get("tail", 0.40))
        dur_f = int(round((lead + d + tail) * FPS))
        start = cur / FPS
        dur = dur_f / FPS
        sid = f"s{i + 1:02d}"
        voz_start = start + lead
        shot = {
            "id": sid,
            "tipo": tipo,
            "startFrame": cur,
            "durFrame": dur_f,
            "start": round(start, 3),
            "dur": round(dur, 3),
            "sub": display,
            "linea": bid,
            "voz": {"start": round(voz_start, 3), "dur": round(d, 3)},
        }
        if "indice" in extra:
            shot["indice"] = extra["indice"]
        shots.append(shot)
        beats_out.append({
            "id": bid, "shot": sid, "who": "voz", "text": LIMPIAR.sub("", display),
            "start": round(voz_start, 3), "dur": round(d, 3),
        })

        # SFX por tipo de plano
        if i > 0:
            gain = 0.78 if tipo in ("paso", "espera", "poder2", "final") else 0.55
            sfx.append({"tipo": "whoosh", "start": round(start, 3), "gain": gain})

        if tipo == "espera":
            sfx.append({"tipo": "pop", "start": round(start + 0.20, 3), "gain": 0.9})
        elif tipo == "tiempo":
            n_ticks = max(4, int((dur - 0.5) / 0.10))
            for k in range(n_ticks):
                sfx.append({"tipo": "tick", "start": round(start + 0.28 + k * 0.10, 3), "gain": 0.55})
        elif tipo == "comparativa":
            sfx.append({"tipo": "impact", "start": round(start + 0.28, 3), "gain": 0.55})
            sfx.append({"tipo": "step", "start": round(start + 0.30, 3), "gain": 0.6})
        elif tipo == "disciplina":
            sfx.append({"tipo": "impact", "start": round(start + 0.26, 3), "gain": 0.85})
        elif tipo == "ganas":
            sfx.append({"tipo": "pop", "start": round(start + 0.24, 3), "gain": 0.8})
            sfx.append({"tipo": "fallo", "start": round(start + dur * 0.62, 3), "gain": 0.55})
        elif tipo == "listo":
            sfx.append({"tipo": "pop", "start": round(start + 0.24, 3), "gain": 0.8})
            sfx.append({"tipo": "fallo", "start": round(start + dur * 0.66, 3), "gain": 0.5})
        elif tipo == "empezar":
            sfx.append({"tipo": "ding", "start": round(start + lead + d * 0.28, 3), "gain": 0.8})
            sfx.append({"tipo": "step", "start": round(start + lead + d * 0.30, 3), "gain": 0.7})
        elif tipo == "paso":
            idx = int(extra.get("indice", 0))
            sfx.append({"tipo": "pop", "start": round(start + 0.16, 3), "gain": 1.0})
            sfx.append({"tipo": "step", "start": round(start + lead + d * 0.10, 3), "gain": 0.75})
            if idx == 2:
                sfx.append({"tipo": "ring", "start": round(start + 0.34, 3), "gain": 0.75})
            else:
                sfx.append({"tipo": "ding", "start": round(start + lead + d * 0.15, 3), "gain": 0.55})
        elif tipo == "escalera":
            sfx.append({"tipo": "step", "start": round(start + 0.22, 3), "gain": 0.65})
            for k in range(3):
                sfx.append({"tipo": "step", "start": round(start + 0.72 + k * 0.56, 3), "gain": 0.55 - k * 0.07})
            sfx.append({"tipo": "sparkle", "start": round(voz_start + d - 0.10, 3), "gain": 0.45})
        elif tipo == "caida":
            sfx.append({"tipo": "impact", "start": round(start + 0.28, 3), "gain": 0.95})
            sfx.append({"tipo": "fallo", "start": round(start + 0.42, 3), "gain": 0.55})
        elif tipo == "futuro":
            sfx.append({"tipo": "tick", "start": round(start + 0.30, 3), "gain": 0.7})
        elif tipo == "levanta":
            sfx.append({"tipo": "riser", "start": round(max(0.0, start + dur * 0.42 - 1.05), 3), "dur": 1.05, "gain": 0.65})
            sfx.append({"tipo": "sparkle", "start": round(start + dur * 0.44, 3), "gain": 0.5})
            sfx.append({"tipo": "step", "start": round(start + dur * 0.78, 3), "gain": 0.75})
        elif tipo == "poder1":
            sfx.append({"tipo": "impact", "start": round(start + 0.30, 3), "gain": 0.7})
        elif tipo == "poder2":
            sfx.append({"tipo": "riser", "start": round(max(0.0, start + 0.30 - 1.25), 3), "dur": 1.25, "gain": 0.7})
            sfx.append({"tipo": "impact", "start": round(start + 0.30, 3), "gain": 1.15})
            sfx.append({"tipo": "sparkle", "start": round(start + 0.34, 3), "gain": 0.9})
        elif tipo == "final":
            sfx.append({"tipo": "riser", "start": round(max(0.0, start + 0.25 - 1.1), 3), "dur": 1.1, "gain": 0.6})
            sfx.append({"tipo": "impact", "start": round(start + 0.25, 3), "gain": 1.0})
            sfx.append({"tipo": "sparkle", "start": round(start + 0.30, 3), "gain": 0.85})

        cur += dur_f

    total = round(cur / FPS, 3)
    timeline = {
        "fps": FPS, "width": W, "height": H, "marca": MARCA,
        "total": total, "totalFrames": cur,
        "shots": shots,
        "beats": beats_out,
        "sfx": sfx,
    }
    return timeline


def stamp(sec: float) -> str:
    ms = int(round(max(0.0, sec) * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def wrap(text: str, width: int = 42):
    words, lines, cur = text.split(), [], ""
    for w in words:
        if len(cur) + len(w) + 1 > width and cur:
            lines.append(cur)
            cur = w
        else:
            cur = (cur + " " + w).strip()
    if cur:
        lines.append(cur)
    return lines


def write_srt(timeline: dict) -> None:
    out = []
    beats = timeline["beats"]
    for n, b in enumerate(beats, start=1):
        start = max(0.0, b["start"] - 0.08)
        end = b["start"] + b["dur"] + 0.46
        # Si dos frases van muy seguidas, el margen de la primera no debe
        # pisar el inicio de la siguiente (algunos reproductores lo muestran mal).
        if n < len(beats):
            next_start = max(0.0, beats[n]["start"] - 0.08)
            end = min(end, next_start - 0.02)
        out.append(str(n))
        out.append(f"{stamp(start)} --> {stamp(end)}")
        out.append("\n".join(wrap(b["text"])))
        out.append("")
    (OUT / f"{SLUG}.srt").write_text("\n".join(out), encoding="utf-8")


def write_guion(timeline: dict) -> None:
    def tc(sec: float) -> str:
        s = max(0.0, sec)
        return f"{int(s // 60):02d}:{s % 60:05.2f}"

    lines = [
        "# Guion · «Nadie viene a salvarte»",
        "",
        "Videos de Motivación · short vertical 9:16",
        "",
        f"Duración total: **{timeline['total']} s** · {W}×{H} · {FPS} fps · {timeline['totalFrames']} frames",
        f"Voz: `{VOZ['voice']}` (rate {VOZ['rate']}, pitch {VOZ['pitch']})",
        "",
        "| Plano | Tiempo | Tipo | Qué se ve | Voz / subtítulo |",
        "|---|---|---|---|---|",
    ]
    descripcion = {
        "gancho": "Stickman sentado bajo un foco dorado; título «NADIE VIENE A SALVARTE».",
        "espera": "Tres tarjetas-infografía («EL MOMENTO PERFECTO», «LA MOTIVACIÓN», «LA SEÑAL») que se tachan una a una.",
        "tiempo": "Contador de días y barra de tiempo avanzando sin parar; el stickman sigue quieto.",
        "comparativa": "Pantalla dividida: «TÚ» sentado y sombrío vs. «QUIEN SE ATREVIÓ» subiendo escalones dorados.",
        "disciplina": "Título «DISCIPLINA ≠ FUERZA»; pesa low-poly tachada; el stickman se planta firme.",
        "ganas": "Medidores «MOTIVACIÓN» (se desploma) vs. «DISCIPLINA» (sigue llena); el stickman avanza igual.",
        "listo": "Puerta dorada y tarjeta «SINTIÉNDOTE LISTO… 23 %» atascada; el stickman espera.",
        "empezar": "La tarjeta cambia a «ACCIÓN 100 %»; el stickman cruza el primer escalón hacia la puerta.",
        "paso": "Tres golpes visuales: reloj 05:00, libro/página y teléfono con llamada entrante.",
        "escalera": "Escalera de escalones dorados; el stickman sube uno a uno («DÍA 1… DÍA 5»).",
        "caida": "Luz roja, stickman caído de rodillas; HUD «GANAS 0 %» y «DÍA 12».",
        "futuro": "Doble exposición: yo caído (izq.) vs. mi futuro yo dorado en lo alto (der.).",
        "levanta": "Se levanta, sacude el polvo y da el siguiente paso; indicador 01·02·03.",
        "poder1": "Plano héroe en penumbra: «NADIE VIENE A SALVARTE».",
        "poder2": "Clímax: brazos en V, rayos dorados, partículas y «ESE ES TU MAYOR PODER».",
        "final": "Cierre: «EMPIEZA HOY.» + marca Videos de Motivación / proyecto-studio.com.",
    }
    for sh in timeline["shots"]:
        voz = LIMPIAR.sub("", sh["sub"])
        lines.append(
            f"| {sh['id']} | {tc(sh['start'])}–{tc(sh['start'] + sh['dur'])} | {sh['tipo']} | "
            f"{descripcion.get(sh['tipo'], '')} | {voz} |"
        )
    lines += [
        "",
        "## Notas de audio",
        "- Música original sintetizada con numpy: 90 BPM, progresión Dm–Bb–F–C, pads cálidos, bajo, arpegio y percusión que crece por secciones.",
        "- Estructura: intro contenida → build en la comparativa → breakdown en la caída → clímax desde «levanta» hasta el cierre.",
        "- SFX sintetizados: whooshes de corte, pops, ticks de tiempo, impactos, risers, pasos, ding, ring y sparkles.",
        "- Mezcla: voz centrada normalizada a -17 dB RMS; música y efectos por debajo; limitador tanh suave.",
        "",
        "## Notas visuales",
        "- Personajes: stickman 3D blanco (cápsulas y esferas) con luz cálida y sombra fría; estilo de las referencias.",
        "- Escenarios/props: low-poly 3D (escaleras, puerta, reloj, libro, teléfono, pesa) + capas 2D tipo infografía.",
        "- Sin marcas de agua de TikTok ni logotipos de terceros: solo marca propia.",
        "",
    ]
    txt = "\n".join(lines)
    (OUT / "guion.md").write_text(txt, encoding="utf-8")
    (ROOT / "guion.md").write_text(txt, encoding="utf-8")


# ---------------------------------------------------------------------------
# Utilidades de síntesis
# ---------------------------------------------------------------------------
_NOTAS = {"C": 0, "C#": 1, "D": 2, "D#": 3, "E": 4, "F": 5, "F#": 6, "G": 7, "G#": 8, "A": 9, "A#": 10, "B": 11}


def hz(note: str) -> float:
    if len(note) >= 3 and note[1] in "#b":
        name, acc, octv = note[0], note[1], int(note[2:])
    else:
        name, acc, octv = note[0], "", int(note[1:])
    semis = _NOTAS[name] + (1 if acc == "#" else -1 if acc == "b" else 0)
    return 440.0 * 2 ** ((semis + (octv - 4) * 12 - 9) / 12)


def add(buf: np.ndarray, x: np.ndarray, t: float, gain: float = 1.0, pan: float = 0.5) -> None:
    """Suma x (mono) en buf estéreo a partir del segundo t. pan 0=izq, 1=der."""
    i0 = int(round(t * SR))
    if i0 >= len(buf):
        return
    if i0 < 0:
        x = x[-i0:]
        i0 = 0
    n = min(len(x), len(buf) - i0)
    if n <= 0:
        return
    buf[i0:i0 + n, 0] += x[:n] * gain * (1.0 - pan * 0.75)
    buf[i0:i0 + n, 1] += x[:n] * gain * (0.25 + pan * 0.75)


def add_stereo(buf: np.ndarray, x: np.ndarray, t: float, gain: float = 1.0) -> None:
    i0 = int(round(t * SR))
    if i0 >= len(buf):
        return
    if i0 < 0:
        x = x[-i0:]
        i0 = 0
    n = min(len(x), len(buf) - i0)
    if n > 0:
        buf[i0:i0 + n] += x[:n] * gain


def fade_edges(x: np.ndarray, a: float, r: float) -> np.ndarray:
    n = len(x)
    na, nr = min(int(a * SR), n), min(int(r * SR), n)
    if na > 0:
        x[:na] *= np.linspace(0, 1, na, dtype=np.float32)
    if nr > 0:
        x[-nr:] *= np.linspace(1, 0, nr, dtype=np.float32)
    return x


def smoothstep(a: float, b: float, x: float) -> float:
    if b <= a:
        return 1.0 if x >= b else 0.0
    t = min(1.0, max(0.0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


# ---------------------------------------------------------------------------
# Instrumentos
# ---------------------------------------------------------------------------
def synth_pad(freqs, dur: float, bright: float = 0.5) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    out = np.zeros(n, dtype=np.float32)
    nharm = 6 if bright > 0.45 else 4
    for j, f in enumerate(freqs):
        for k, det in enumerate((-0.004, 0.0, 0.004)):
            ff = f * (1 + det)
            ph = 2 * np.pi * ff * t + j * 0.6 + k * 1.1
            w = np.zeros(n, dtype=np.float32)
            for h in range(1, nharm + 1):
                w += (np.sin(h * ph) * (0.72 ** (h - 1)) / h).astype(np.float32)
            out += w * (0.5 / (1 + j * 0.28)) / 3.0
    env = np.ones(n, dtype=np.float32)
    na, nr = min(int(0.65 * SR), n), min(int(1.4 * SR), n)
    env[:na] = np.linspace(0, 1, na, dtype=np.float32) ** 0.8
    env[-nr:] = np.linspace(1, 0, nr, dtype=np.float32) ** 1.2
    lfo = (0.90 + 0.10 * np.sin(2 * np.pi * 0.13 * t + 0.4)).astype(np.float32)
    return (out * env * lfo).astype(np.float32)


def synth_bass(f: float, dur: float) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    w = np.sin(2 * np.pi * f * t) + 0.36 * np.sin(2 * np.pi * 2 * f * t) + 0.14 * np.sin(2 * np.pi * 3 * f * t)
    env = (1 - np.exp(-t * 90)) * np.exp(-t * 1.8)
    return (w * env).astype(np.float32)


def synth_pluck(f: float, dur: float = 0.9, decay: float = 7.5) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    ph = 2 * np.pi * f * t
    w = np.sin(ph) + 0.42 * np.sin(2 * ph) * np.exp(-t * 16) + 0.18 * np.sin(3 * ph) * np.exp(-t * 26)
    env = (1 - np.exp(-t * 180)) * np.exp(-t * decay)
    return fade_edges((w * env).astype(np.float32), 0.0, 0.08)


def synth_kick(gain_shape: float = 1.0) -> np.ndarray:
    n = int(0.30 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = 46 + 95 * np.exp(-t * 34)
    w = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 13.5)
    click = (np.random.default_rng(21).standard_normal(n).astype(np.float32)) * np.exp(-t * 220) * 0.25
    return ((w + click) * gain_shape).astype(np.float32)


def synth_clap(rng) -> np.ndarray:
    n = int(0.22 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    # banda media: diferencia de medias móviles
    k = 9
    low = np.convolve(noise, np.ones(k) / k, mode="same").astype(np.float32)
    band = noise - low
    env = np.exp(-t * 26) * (0.55 + 0.45 * np.exp(-t * 80))
    return fade_edges((band * env).astype(np.float32), 0.0, 0.03)


def synth_hat(rng, open_: bool = False) -> np.ndarray:
    dur = 0.12 if open_ else 0.045
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    noise = np.concatenate([[0.0], np.diff(noise)]).astype(np.float32)
    env = np.exp(-t * (34 if open_ else 105))
    return (noise * env).astype(np.float32)


def synth_crash(dur: float = 1.8) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(77)
    noise = rng.standard_normal(n).astype(np.float32)
    noise = np.concatenate([[0.0], np.diff(noise)]).astype(np.float32)
    env = np.exp(-t * 3.2) * (1 - np.exp(-t * 150))
    return (noise * env).astype(np.float32)


# ---------------------------------------------------------------------------
# Música
# ---------------------------------------------------------------------------
def make_music(total: float, timeline: dict) -> np.ndarray:
    n = int((total + 1.0) * SR)
    buf = np.zeros((n, 2), dtype=np.float32)
    rng = np.random.default_rng(2026)

    bpm = 90.0
    beat = 60.0 / bpm
    bar = beat * 4
    chords = [
        ("D2", ["D3", "A3", "D4", "F4"]),
        ("Bb1", ["Bb2", "F3", "Bb3", "D4"]),
        ("F2", ["F3", "C4", "F4", "A4"]),
        ("C2", ["C3", "G3", "C4", "E4"]),
    ]
    arp_idx = [0, 1, 2, 3, 2, 1, 2, 3]

    def shot_start(tipo: str, default: float) -> float:
        for s in timeline["shots"]:
            if s["tipo"] == tipo:
                return float(s["start"])
        return default

    t_build = shot_start("comparativa", 12.0)
    t_break = shot_start("caida", 36.0)
    t_climax = shot_start("levanta", 44.0)
    t_power = shot_start("poder2", 50.0)
    t_final = shot_start("final", total - 5.0)

    def energy(t: float) -> float:
        if t < t_build:
            return 0.34
        if t < t_break:
            return 0.70 + 0.10 * smoothstep(t_build, t_break, t)
        if t < t_climax:
            return 0.22
        if t < t_final:
            return 0.95 + 0.05 * smoothstep(t_climax, t_power, t)
        return 0.9

    # ---- Pads y bajo por compás ----
    n_bars = int(math.ceil(total / bar)) + 1
    for b in range(n_bars):
        t0 = b * bar
        bass_note, notes = chords[b % 4]
        e = energy(t0 + 0.05)
        near_climax = t0 >= t_climax - 0.2
        bright = 0.75 if near_climax else (0.55 if e > 0.5 else 0.35)
        pad = synth_pad([hz(x) for x in notes], bar + 1.25, bright=bright)
        pad_gain = (0.24 if near_climax else 0.19) * (0.85 if e < 0.3 else 1.0)
        add(buf, pad, t0, gain=pad_gain, pan=0.5)
        if near_climax:
            hi = synth_pad([hz(x) for x in notes[1:]] , bar + 1.25, bright=0.3)
            add(buf, hi, t0, gain=0.085, pan=0.5)
        # pulso de bajo en corcheas
        pattern = [1.0, 0.0, 0.62, 0.0, 0.92, 0.0, 0.58, 0.46] if near_climax else [1.0, 0.0, 0.0, 0.0, 0.72, 0.0, 0.0, 0.38]
        if e < 0.3:
            pattern = [0.9, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]
        for k, amp in enumerate(pattern):
            if amp <= 0:
                continue
            tb = t0 + k * beat * 0.5
            if tb >= total - 0.1:
                continue
            add(buf, synth_bass(hz(bass_note), beat * 1.05), tb, gain=0.42 * amp, pan=0.5)

    # ---- Arpegio con eco ----
    step = beat * 0.5
    n_steps = int(total / step)
    for i in range(n_steps):
        t = i * step
        b = int(t / bar)
        bass_note, notes = chords[b % 4]
        e = energy(t)
        if t < 0.55:
            continue
        note = notes[arp_idx[i % len(arp_idx)]]
        # subir una octava en el clímax
        octv = 2 if (t >= t_climax and t < t_final) else 1
        f = hz(note) * (2 ** octv) * 0.5
        g = (0.075 if e < 0.3 else 0.085) * (1.15 if t >= t_climax else 1.0)
        if t > t_final:
            g *= 0.7
        pan = 0.32 + 0.36 * ((i % 2) * 0.75 + 0.125)
        pl = synth_pluck(f, 0.85, 7.0 if e < 0.3 else 8.2)
        add(buf, pl, t, gain=g, pan=pan)
        # eco
        add(buf, pl, t + step * 1.5, gain=g * 0.33, pan=1.0 - pan)
        add(buf, pl, t + step * 3.0, gain=g * 0.14, pan=pan)

    # ---- Percusión ----
    n_eighths = int(total / step)
    for i in range(n_eighths + 1):
        t = i * step
        if t >= total - 0.05:
            break
        e = energy(t)
        in_bar = i % 8
        bar_i = i // 8
        # bombo
        if e >= 0.6:
            if in_bar in (0, 4) or (in_bar == 6 and e > 0.85 and i % 16 != 14):
                add(buf, synth_kick(), t, gain=0.44 * (1.0 if in_bar in (0, 4) else 0.55), pan=0.5)
            if in_bar == 3 and e > 0.85 and bar_i % 2 == 1:
                add(buf, synth_kick(), t, gain=0.20, pan=0.5)
        else:
            # latido suave en intro y breakdown
            if in_bar == 0:
                add(buf, synth_kick(), t, gain=0.22, pan=0.5)
                add(buf, synth_kick(), t + 0.20, gain=0.11, pan=0.5)
        # palmas / caja
        if e >= 0.68 and in_bar in (2, 6):
            add(buf, synth_clap(rng), t, gain=0.24, pan=0.5)
            add(buf, synth_clap(rng), t + 0.012, gain=0.10, pan=0.6)
        # hats
        if e >= 0.64:
            g = 0.050 if in_bar % 2 == 0 else 0.075
            if e > 0.9:
                g *= 1.12
            add(buf, synth_hat(rng, open_=(in_bar == 7 and bar_i % 2 == 0)), t, gain=g, pan=0.62)
        elif t > t_break and t < t_climax and in_bar in (2, 6):
            add(buf, synth_hat(rng), t, gain=0.022, pan=0.6)

    # ---- Crashing cymbals en las entradas ----
    for tc, g in ((t_build, 0.14), (t_climax, 0.20), (t_power, 0.24), (t_final, 0.20)):
        add(buf, synth_crash(2.0), tc, gain=g, pan=0.5)

    # ---- Aire estéreo (ruido muy suave) ----
    air = rng.standard_normal(len(buf)).astype(np.float32)
    air = np.convolve(air, np.ones(220) / 220, mode="same").astype(np.float32)
    air = np.concatenate([[0.0], np.diff(air)]).astype(np.float32)
    buf[:, 0] += air * 0.018
    buf[:, 1] += np.roll(air, 917) * 0.018

    # ---- Fades globales ----
    buf[: int(total * SR)] = buf[: int(total * SR)]
    fade_in = int(0.9 * SR)
    buf[:fade_in] *= np.linspace(0, 1, fade_in, dtype=np.float32)[:, None] ** 1.2
    fade_out = int(2.2 * SR)
    buf[-fade_out:] *= np.linspace(1, 0, fade_out, dtype=np.float32)[:, None] ** 1.5

    buf = buf[: int(total * SR)]
    rms = float(np.sqrt(np.mean(buf ** 2) + 1e-12))
    buf *= 0.070 / rms
    peak = float(np.max(np.abs(buf)) + 1e-9)
    if peak > 0.82:
        buf *= 0.82 / peak
    return buf.astype(np.float32)


# ---------------------------------------------------------------------------
# SFX
# ---------------------------------------------------------------------------
def sfx_whoosh(dur: float = 0.40) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(31)
    noise = rng.standard_normal(n).astype(np.float32)
    kernel = np.hanning(90).astype(np.float32)
    kernel /= kernel.sum()
    low = np.convolve(noise, kernel, mode="same").astype(np.float32)
    band = noise - low
    env = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 2
    return (band * env * 0.7).astype(np.float32)


def sfx_riser(dur: float = 1.1) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(47)
    noise = rng.standard_normal(n).astype(np.float32)
    kernel = np.hanning(24).astype(np.float32)
    kernel /= kernel.sum()
    hp = noise - np.convolve(noise, kernel, mode="same").astype(np.float32)
    f0, f1 = 130.0, 520.0
    freq = f0 * (f1 / f0) ** (t / dur)
    chirp = np.sin(2 * np.pi * np.cumsum(freq) / SR).astype(np.float32)
    env = (t / dur) ** 2.2
    return ((hp * 0.55 + chirp * 0.35) * env).astype(np.float32)


def sfx_impact() -> np.ndarray:
    n = int(1.05 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = 92 * np.exp(-t * 5.0) + 36
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4.2)
    rng = np.random.default_rng(13)
    click = rng.standard_normal(n).astype(np.float32) * np.exp(-t * 160) * 0.5
    tail = rng.standard_normal(n).astype(np.float32) * np.exp(-t * 9) * 0.08
    return fade_edges((sub + click + tail).astype(np.float32), 0.0, 0.1)


def sfx_bell(f: float, dur: float, decay: float = 3.0) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    w = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2.01 * f * t) + 0.15 * np.sin(2 * np.pi * 3.02 * f * t)
    return fade_edges((w * np.exp(-t * decay)).astype(np.float32), 0.0, 0.05)


def sfx_ding() -> np.ndarray:
    n = int(1.0 * SR)
    out = np.zeros(n, dtype=np.float32)
    for k, (f, t0) in enumerate([(880.0, 0.0), (1108.7, 0.08), (1318.5, 0.16)]):
        b = sfx_bell(f, 0.75, 3.4)
        i0 = int(t0 * SR)
        out[i0:i0 + len(b)] += b * (0.8 - k * 0.1)
    return out


def sfx_sparkle() -> np.ndarray:
    n = int(1.7 * SR)
    out = np.zeros(n, dtype=np.float32)
    for k, f in enumerate([659.3, 784.0, 987.8, 1318.5, 1568.0, 1975.5, 2637.0]):
        b = sfx_bell(f, 0.95, 4.0)
        i0 = int(k * 0.07 * SR)
        if i0 + len(b) <= n:
            out[i0:i0 + len(b)] += b * 0.5
    return out


def sfx_pop() -> np.ndarray:
    n = int(0.13 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = 520 * np.exp(-t * 26) + 180
    w = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 34)
    rng = np.random.default_rng(5)
    click = rng.standard_normal(n).astype(np.float32) * np.exp(-t * 200) * 0.25
    return fade_edges((w + click).astype(np.float32), 0.0, 0.02)


def sfx_tick() -> np.ndarray:
    n = int(0.035 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(9)
    noise = rng.standard_normal(n).astype(np.float32) * np.exp(-t * 230)
    ping = np.sin(2 * np.pi * 1450 * t) * np.exp(-t * 120) * 0.4
    return (noise * 0.6 + ping).astype(np.float32)


def sfx_step() -> np.ndarray:
    n = int(0.24 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = 58 + 80 * np.exp(-t * 30)
    thump = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 20)
    rng = np.random.default_rng(17)
    click = rng.standard_normal(n).astype(np.float32) * np.exp(-t * 140) * 0.3
    return fade_edges((thump + click).astype(np.float32), 0.0, 0.04)


def sfx_fallo() -> np.ndarray:
    n = int(0.36 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = np.where(t < 0.17, 196.0, 147.0).astype(np.float32)
    saw = 2 * ((np.cumsum(f) / SR) % 1.0) - 1
    env = np.minimum(1.0, t * 200) * np.exp(-t * 8.0)
    return fade_edges(np.tanh(saw * 1.6) * env * 0.6, 0.0, 0.04).astype(np.float32)


def sfx_ring() -> np.ndarray:
    n = int(0.85 * SR)
    out = np.zeros(n, dtype=np.float32)
    t = np.arange(n, dtype=np.float32) / SR
    for burst in range(2):
        i0 = int(burst * 0.38 * SR)
        m = int(0.28 * SR)
        tt = np.arange(m, dtype=np.float32) / SR
        f = np.where((tt * 16) % 1 < 0.5, 1396.9, 1760.0).astype(np.float32)
        tone = np.sin(2 * np.pi * np.cumsum(f) / SR)
        gate = (0.5 + 0.5 * np.sin(2 * np.pi * 16 * tt))
        env = np.minimum(1, tt * 120) * np.exp(-tt * 5.5)
        seg = (tone * (0.55 + 0.45 * gate) * env * 0.55).astype(np.float32)
        out[i0:i0 + m] += seg[: max(0, min(m, n - i0))]
    return out


# ---------------------------------------------------------------------------
# Mezcla
# ---------------------------------------------------------------------------
def mix_sfx(timeline: dict, n: int) -> np.ndarray:
    sfx = np.zeros((n, 2), dtype=np.float32)
    cache = {}
    for ev in timeline["sfx"]:
        tipo, t0 = ev["tipo"], float(ev["start"])
        gain = float(ev.get("gain", 1.0))
        if tipo == "whoosh":
            x = cache.setdefault("whoosh", sfx_whoosh())
            add(sfx, x, t0 - 0.12, gain=0.23 * gain, pan=0.5)
        elif tipo == "riser":
            dur = float(ev.get("dur", 1.1))
            add(sfx, sfx_riser(dur), t0, gain=0.22 * gain, pan=0.5)
        elif tipo == "impact":
            add(sfx, sfx_impact(), t0, gain=0.55 * gain, pan=0.5)
        elif tipo == "pop":
            add(sfx, sfx_pop(), t0, gain=0.28 * gain, pan=0.45)
        elif tipo == "tick":
            add(sfx, sfx_tick(), t0, gain=0.17 * gain, pan=0.58)
        elif tipo == "ding":
            add(sfx, sfx_ding(), t0, gain=0.20 * gain, pan=0.5)
        elif tipo == "sparkle":
            add(sfx, sfx_sparkle(), t0, gain=0.20 * gain, pan=0.5)
        elif tipo == "step":
            add(sfx, sfx_step(), t0, gain=0.34 * gain, pan=0.5)
            add(sfx, cache.setdefault("pop_step", sfx_pop()), t0, gain=0.12 * gain, pan=0.55)
        elif tipo == "fallo":
            add(sfx, sfx_fallo(), t0, gain=0.19 * gain, pan=0.5)
        elif tipo == "ring":
            add(sfx, sfx_ring(), t0, gain=0.30 * gain, pan=0.5)
    return sfx


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true", help="regenera las voces aunque exista caché")
    args = ap.parse_args()

    print("1) Voces (edge-tts)...")
    for bid, text, _, _ in GUION:
        synth_beat(bid, text, args.force)

    print("2) Midiendo duraciones...")
    voices = {}
    durations = {}
    for bid, text, _, _ in GUION:
        x = load_voice(bid)
        voices[bid] = x
        durations[bid] = len(x) / SR
        print(f"  {bid:5s} {durations[bid]:5.2f}s  {LIMPIAR.sub('', text)[:58]}")

    timeline = build_timeline(durations)
    total = timeline["total"]
    print(f"3) Timeline: {total}s · {timeline['totalFrames']} frames · {len(timeline['shots'])} planos")

    n = int(total * SR) + SR // 2
    voz = np.zeros((n, 2), dtype=np.float32)
    for b in timeline["beats"]:
        x = voices[b["id"]]
        i0 = int(round(b["start"] * SR))
        m = min(len(x), n - i0)
        voz[i0:i0 + m, 0] += x[:m]
        voz[i0:i0 + m, 1] += x[:m]
    voz = voz[: int(total * SR)]

    print("4) Música y efectos...")
    musica = make_music(total, timeline)
    sfx = mix_sfx(timeline, n)

    mm = np.zeros((n, 2), dtype=np.float32)
    mm[: len(musica)] += musica
    mm += sfx
    voz_len = int(total * SR)
    mezcla = voz[:voz_len] + mm[:voz_len]
    # Limitador suave y normalización de seguridad
    mezcla = np.tanh(mezcla * 1.10) / np.tanh(1.10)
    peak = float(np.max(np.abs(mezcla)) + 1e-9)
    if peak > 0.94:
        mezcla *= 0.94 / peak

    def write_wav(path: Path, data: np.ndarray) -> None:
        data16 = np.clip(data, -1.0, 1.0)
        pcm = (data16 * 32767.0).astype("<i2")
        with wave.open(str(path), "wb") as w:
            w.setnchannels(2)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes(pcm.tobytes())

    def tail_trim(x: np.ndarray) -> np.ndarray:
        return x[: int(total * SR)]

    write_wav(PUB / "master.wav", tail_trim(mezcla))
    write_wav(OUT / "master.wav", tail_trim(mezcla))
    write_wav(OUT / "voz.wav", tail_trim(voz))
    write_wav(OUT / "musica.wav", tail_trim(mm))

    def rms_db(x: np.ndarray) -> float:
        return 20 * math.log10(float(np.sqrt(np.mean(x ** 2) + 1e-12)) + 1e-12)

    print(
        f"   niveles RMS: mezcla {rms_db(tail_trim(mezcla)):.1f} dB · voz {rms_db(tail_trim(voz)):.1f} dB · "
        f"música+sfx {rms_db(tail_trim(mm)):.1f} dB · pico {20 * math.log10(float(np.max(np.abs(mezcla))) + 1e-9):.1f} dB"
    )
    print(f"   muestras: voz {len(voz)} · mezcla {len(mezcla)} · esperado {int(total * SR)}")

    print("5) Escribiendo timeline, SRT y guion...")
    (ROOT / "src" / "timeline.json").write_text(json.dumps(timeline, ensure_ascii=False, indent=2), encoding="utf-8")
    write_srt(timeline)
    write_guion(timeline)
    print("Listo.")


if __name__ == "__main__":
    main()
