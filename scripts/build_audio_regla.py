"""
Genera la voz, la música, los efectos y el timeline del short
«La regla de los primeros 10 minutos» (90 s, 1080x1920).

Reutiliza el motor de síntesis de scripts/build_audio.py (instrumentos, SFX y
mezcla) para que los dos shorts suenen como la misma casa.

Salidas:
  public/audio/regla.wav          mezcla final (voz + música + SFX)
  out/regla-10-minutos.srt        subtítulos
  src/timeline-regla.json         tiempos de planos, beats y SFX
  guion-regla.md                  guion con timecodes
"""

from __future__ import annotations

import argparse
import asyncio
import json
import math
import re
import sys
import wave
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
import build_audio as base  # noqa: E402

SR = base.SR
FPS = base.FPS
W = base.W
H = base.H
ROOT = base.ROOT
PUB = base.PUB
OUT = base.OUT
BEATS = base.BEATS

SLUG = "regla-10-minutos"
MARCA = "1% más exitoso cada día"

# Un poco más rápido que el short anterior para que el guion quepa en ~90 s.
base.VOZ = {"voice": "es-MX-JorgeNeural", "rate": "+10%", "pitch": "-4Hz"}

LIMPIAR = re.compile(r"\*")

# ---------------------------------------------------------------------------
# Guion. Los asteriscos *...* marcan el énfasis dorado de los subtítulos.
# (id, texto, tipo de plano, opciones)
# ---------------------------------------------------------------------------
GUION = [
    ("r01", "Nadie te dice esto: la razón por la que sigues *estancado* no es porque ganes poco.", "gancho", {"lead": 0.50, "tail": 0.40}),
    ("r02", "Es por lo que haces en los *primeros diez minutos* después de cobrar.", "gancho2", {"lead": 0.28, "tail": 0.50}),
    ("r03", "La mayoría trabaja duro todo el mes para pagar las cuentas de *todos los demás*.", "problema", {"lead": 0.32, "tail": 0.40}),
    ("r04", "El alquiler, los servicios, los gustos, las salidas... y las *deudas*.", "gastos", {"lead": 0.24, "tail": 0.34}),
    ("r05", "Y si al final sobra algo, recién ahí piensan en su futuro. Casi *nunca* sobra.", "problema2", {"lead": 0.28, "tail": 0.40}),
    ("r06", "Mientras más ganas, más gastas. Y terminas atrapado en una *carrera sin salida*.", "loop", {"lead": 0.32, "tail": 0.44}),
    ("r07", "Quienes construyen éxito real juegan con otras reglas: se tratan como su *factura más importante*.", "factura", {"lead": 0.38, "tail": 0.48}),
    ("r08", "Aplica este sistema desde tu próximo pago. Sin importar cuánto *ganes*.", "sistema", {"lead": 0.30, "tail": 0.38}),
    ("r09", "Antes de gastar un solo centavo, separa automáticamente el *diez por ciento* para ti.", "regla", {"lead": 0.32, "tail": 0.38}),
    ("r10", "Si no te alcanza, empieza con el *cinco*. No es para vacaciones ni emergencias: es tu *fondo de libertad*.", "fondo", {"lead": 0.30, "tail": 0.44}),
    ("r11", "Después paga tus gastos básicos. Y solo con lo que quede, *disfruta sin culpa*.", "basicos", {"lead": 0.26, "tail": 0.38}),
    ("r12", "Piénsalo: si mañana te bajaran el sueldo un *diez por ciento*, tendrías que adaptarte para vivir igual.", "corte", {"lead": 0.32, "tail": 0.40}),
    ("r13", "Hazlo hoy, pero a tu favor. Tu patrimonio crece en silencio, mes tras mes, sin depender de la *fuerza de voluntad*.", "patrimonio", {"lead": 0.32, "tail": 0.46}),
    ("r14", "La motivación dura un día. Un *sistema* te cambia la vida para siempre.", "cierre", {"lead": 0.32, "tail": 0.55}),
    ("r15", "Guarda este video para no olvidarlo en tu próximo pago, compártelo con alguien que lo necesite y *sígueme* si quieres dominar tu dinero.", "final", {"lead": 0.34, "tail": 3.30}),
]

TEXTOS = {b[0]: b[1] for b in GUION}


# ---------------------------------------------------------------------------
# SFX nuevos (moneda y papel)
# ---------------------------------------------------------------------------
def sfx_coin() -> np.ndarray:
    """Moneda: dos parciales metálicos brillantes con caída corta."""
    n = int(0.55 * SR)
    out = np.zeros(n, dtype=np.float32)
    for k, (f, t0, g) in enumerate([(2093.0, 0.0, 0.55), (2637.0, 0.045, 0.42), (3136.0, 0.09, 0.30)]):
        b = base.sfx_bell(f, 0.42, 5.5)
        i0 = int(t0 * SR)
        out[i0:i0 + len(b)] += b[: max(0, n - i0)] * g
    rng = np.random.default_rng(23)
    click = rng.standard_normal(n).astype(np.float32) * np.exp(-np.arange(n) / SR * 140) * 0.12
    return base.fade_edges(out + click, 0.0, 0.05)


def sfx_paper() -> np.ndarray:
    """Billete/hoja que se desliza: ruido de banda alta con sobre corto."""
    n = int(0.30 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(37)
    noise = rng.standard_normal(n).astype(np.float32)
    kernel = np.hanning(18).astype(np.float32)
    kernel /= kernel.sum()
    low = np.convolve(noise, kernel, mode="same").astype(np.float32)
    band = noise - low
    env = np.sin(np.pi * np.clip(t / 0.30, 0, 1)) ** 1.6
    return (band * env * 0.55).astype(np.float32)


# ---------------------------------------------------------------------------
# Timeline
# ---------------------------------------------------------------------------
def build_timeline(durations: dict) -> dict:
    shots, beats_out, sfx = [], [], []
    cur = 0

    for i, (bid, display, tipo, extra) in enumerate(GUION):
        d = durations[bid]
        lead = float(extra.get("lead", 0.30))
        tail = float(extra.get("tail", 0.40))
        dur_f = int(round((lead + d + tail) * FPS))
        start = cur / FPS
        dur = dur_f / FPS
        sid = f"s{i + 1:02d}"
        voz_start = start + lead

        shots.append({
            "id": sid,
            "tipo": tipo,
            "startFrame": cur,
            "durFrame": dur_f,
            "start": round(start, 3),
            "dur": round(dur, 3),
            "sub": display,
            "linea": bid,
            "voz": {"start": round(voz_start, 3), "dur": round(d, 3)},
        })
        beats_out.append({
            "id": bid, "shot": sid, "who": "voz", "text": LIMPIAR.sub("", display),
            "start": round(voz_start, 3), "dur": round(d, 3),
        })

        # Corte
        if i > 0:
            sfx.append({"tipo": "whoosh", "start": round(start, 3), "gain": 0.72})

        if tipo == "gancho":
            sfx.append({"tipo": "impact", "start": round(start + 0.24, 3), "gain": 0.85})
            sfx.append({"tipo": "tick", "start": round(start + lead + 0.22, 3), "gain": 0.65})
        elif tipo == "gancho2":
            for k in range(4):
                sfx.append({"tipo": "tick", "start": round(start + 0.18 + k * 0.24, 3), "gain": 0.6 - k * 0.06})
            sfx.append({"tipo": "pop", "start": round(voz_start + d - 0.05, 3), "gain": 0.8})
        elif tipo == "problema":
            sfx.append({"tipo": "paper", "start": round(start + 0.30, 3), "gain": 0.85})
            sfx.append({"tipo": "coin", "start": round(voz_start + d * 0.55, 3), "gain": 0.6})
        elif tipo == "gastos":
            for k in range(3):
                sfx.append({"tipo": "paper", "start": round(start + 0.14 + k * 0.22, 3), "gain": 0.7 - k * 0.08})
            sfx.append({"tipo": "coin", "start": round(voz_start + d * 0.55, 3), "gain": 0.5})
        elif tipo == "problema2":
            sfx.append({"tipo": "fallo", "start": round(start + 0.34, 3), "gain": 0.6})
            sfx.append({"tipo": "tick", "start": round(voz_start + d * 0.5, 3), "gain": 0.5})
        elif tipo == "loop":
            sfx.append({"tipo": "fallo", "start": round(start + 0.28, 3), "gain": 0.8})
            for k in range(5):
                sfx.append({"tipo": "tick", "start": round(start + 0.62 + k * 0.28, 3), "gain": 0.4})
        elif tipo == "factura":
            sfx.append({"tipo": "ding", "start": round(start + 0.30, 3), "gain": 0.8})
            sfx.append({"tipo": "impact", "start": round(voz_start + d * 0.45, 3), "gain": 0.7})
        elif tipo == "sistema":
            sfx.append({"tipo": "pop", "start": round(start + 0.22, 3), "gain": 0.8})
            sfx.append({"tipo": "step", "start": round(voz_start + 0.12, 3), "gain": 0.7})
        elif tipo == "regla":
            sfx.append({"tipo": "ding", "start": round(start + 0.28, 3), "gain": 0.8})
            sfx.append({"tipo": "coin", "start": round(voz_start + d * 0.55, 3), "gain": 0.9})
        elif tipo == "fondo":
            sfx.append({"tipo": "coin", "start": round(start + 0.30, 3), "gain": 0.9})
            sfx.append({"tipo": "coin", "start": round(start + 0.58, 3), "gain": 0.7})
            sfx.append({"tipo": "sparkle", "start": round(voz_start + d * 0.72, 3), "gain": 0.65})
        elif tipo == "basicos":
            sfx.append({"tipo": "tick", "start": round(start + 0.30, 3), "gain": 0.6})
            sfx.append({"tipo": "tick", "start": round(start + 0.60, 3), "gain": 0.55})
            sfx.append({"tipo": "ding", "start": round(voz_start + d * 0.66, 3), "gain": 0.7})
        elif tipo == "corte":
            sfx.append({"tipo": "fallo", "start": round(start + 0.28, 3), "gain": 0.6})
            sfx.append({"tipo": "pop", "start": round(voz_start + d * 0.55, 3), "gain": 0.7})
        elif tipo == "patrimonio":
            sfx.append({"tipo": "riser", "start": round(max(0.0, start + dur * 0.42 - 1.05), 3), "dur": 1.05, "gain": 0.65})
            for k in range(3):
                sfx.append({"tipo": "coin", "start": round(start + 0.55 + k * 0.42, 3), "gain": 0.65 - k * 0.08})
            sfx.append({"tipo": "sparkle", "start": round(voz_start + d * 0.82, 3), "gain": 0.6})
        elif tipo == "cierre":
            sfx.append({"tipo": "impact", "start": round(start + 0.28, 3), "gain": 0.9})
            sfx.append({"tipo": "sparkle", "start": round(voz_start + d * 0.55, 3), "gain": 0.7})
        elif tipo == "final":
            sfx.append({"tipo": "riser", "start": round(max(0.0, start + 0.30 - 1.15), 3), "dur": 1.15, "gain": 0.6})
            sfx.append({"tipo": "impact", "start": round(start + 0.30, 3), "gain": 1.05})
            sfx.append({"tipo": "sparkle", "start": round(start + 0.36, 3), "gain": 0.85})
            sfx.append({"tipo": "coin", "start": round(start + 0.9, 3), "gain": 0.5})

        cur += dur_f

    total = round(cur / FPS, 3)
    return {
        "fps": FPS, "width": W, "height": H, "marca": MARCA,
        "total": total, "totalFrames": cur,
        "shots": shots, "beats": beats_out, "sfx": sfx,
    }


# ---------------------------------------------------------------------------
# Música: misma casa, 96 BPM, Am–F–C–G, con reloj en la intro
# ---------------------------------------------------------------------------
def make_music(total: float, timeline: dict) -> np.ndarray:
    n = int((total + 1.0) * SR)
    buf = np.zeros((n, 2), dtype=np.float32)
    rng = np.random.default_rng(2027)

    bpm = 96.0
    beat = 60.0 / bpm
    bar = beat * 4
    chords = [
        ("A1", ["A2", "E3", "A3", "C4"]),
        ("F1", ["F2", "C3", "F3", "A3"]),
        ("C2", ["C3", "G3", "C4", "E4"]),
        ("G1", ["G2", "D3", "G3", "B3"]),
    ]
    arp_idx = [0, 1, 2, 3, 2, 1, 2, 3]

    def start_of(tipo: str, default: float) -> float:
        for s in timeline["shots"]:
            if s["tipo"] == tipo:
                return float(s["start"])
        return default

    t_build = start_of("problema", 7.0)
    t_break = start_of("loop", 27.0)
    t_factura = start_of("factura", 35.0)
    t_regla = start_of("regla", 46.0)
    t_fondo = start_of("fondo", 54.0)
    t_basicos = start_of("basicos", 62.0)
    t_corte = start_of("corte", 68.0)
    t_patrimonio = start_of("patrimonio", 76.0)
    t_cierre = start_of("cierre", 83.0)
    t_final = start_of("final", total - 6.0)

    def energy(t: float) -> float:
        if t < t_build:
            return 0.42
        if t < t_break:
            return 0.62 + 0.16 * base.smoothstep(t_build, t_break, t)
        if t < t_factura:
            return 0.30
        if t < t_regla:
            return 0.60 + 0.12 * base.smoothstep(t_factura, t_regla, t)
        if t < t_fondo:
            return 0.82
        if t < t_basicos:
            return 0.88
        if t < t_corte:
            return 0.70
        if t < t_patrimonio:
            return 0.84
        if t < t_cierre:
            return 0.96
        if t < t_final:
            return 0.98
        return 0.90

    # Pads y bajo por compás
    n_bars = int(math.ceil(total / bar)) + 1
    for b in range(n_bars):
        t0 = b * bar
        bass_note, notes = chords[b % 4]
        e = energy(t0 + 0.05)
        near_climax = t0 >= t_patrimonio - 0.2
        bright = 0.75 if near_climax else (0.55 if e > 0.5 else 0.35)
        pad = base.synth_pad([base.hz(x) for x in notes], bar + 1.25, bright=bright)
        pad_gain = (0.24 if near_climax else 0.19) * (0.85 if e < 0.3 else 1.0)
        base.add(buf, pad, t0, gain=pad_gain, pan=0.5)
        if near_climax:
            hi = base.synth_pad([base.hz(x) for x in notes[1:]], bar + 1.25, bright=0.3)
            base.add(buf, hi, t0, gain=0.085, pan=0.5)
        pattern = [1.0, 0.0, 0.62, 0.0, 0.92, 0.0, 0.58, 0.46] if near_climax else [1.0, 0.0, 0.0, 0.0, 0.72, 0.0, 0.0, 0.38]
        if e < 0.3:
            pattern = [0.9, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]
        for k, amp in enumerate(pattern):
            if amp <= 0:
                continue
            tb = t0 + k * beat * 0.5
            if tb >= total - 0.1:
                continue
            base.add(buf, base.synth_bass(base.hz(bass_note), beat * 1.05), tb, gain=0.42 * amp, pan=0.5)

    # Arpegio con eco
    step = beat * 0.5
    n_steps = int(total / step)
    for i in range(n_steps):
        t = i * step
        b = int(t / bar)
        _, notes = chords[b % 4]
        e = energy(t)
        if t < 0.55:
            continue
        note = notes[arp_idx[i % len(arp_idx)]]
        octv = 2 if (t >= t_patrimonio and t < t_final) else 1
        f = base.hz(note) * (2 ** octv) * 0.5
        g = (0.075 if e < 0.3 else 0.085) * (1.15 if t >= t_patrimonio else 1.0)
        if t > t_final:
            g *= 0.7
        pan = 0.32 + 0.36 * ((i % 2) * 0.75 + 0.125)
        pl = base.synth_pluck(f, 0.85, 7.0 if e < 0.3 else 8.2)
        base.add(buf, pl, t, gain=g, pan=pan)
        base.add(buf, pl, t + step * 1.5, gain=g * 0.33, pan=1.0 - pan)
        base.add(buf, pl, t + step * 3.0, gain=g * 0.14, pan=pan)

    # Percusión
    n_eighths = int(total / step)
    for i in range(n_eighths + 1):
        t = i * step
        if t >= total - 0.05:
            break
        e = energy(t)
        in_bar = i % 8
        bar_i = i // 8
        if e >= 0.6:
            if in_bar in (0, 4) or (in_bar == 6 and e > 0.85 and i % 16 != 14):
                base.add(buf, base.synth_kick(), t, gain=0.44 * (1.0 if in_bar in (0, 4) else 0.55), pan=0.5)
            if in_bar == 3 and e > 0.85 and bar_i % 2 == 1:
                base.add(buf, base.synth_kick(), t, gain=0.20, pan=0.5)
        else:
            if in_bar == 0:
                base.add(buf, base.synth_kick(), t, gain=0.22, pan=0.5)
                base.add(buf, base.synth_kick(), t + 0.20, gain=0.11, pan=0.5)
        if e >= 0.68 and in_bar in (2, 6):
            base.add(buf, base.synth_clap(rng), t, gain=0.24, pan=0.5)
            base.add(buf, base.synth_clap(rng), t + 0.012, gain=0.10, pan=0.6)
        if e >= 0.64:
            g = 0.050 if in_bar % 2 == 0 else 0.075
            if e > 0.9:
                g *= 1.12
            base.add(buf, base.synth_hat(rng, open_=(in_bar == 7 and bar_i % 2 == 0)), t, gain=g, pan=0.62)
        elif t > t_break and t < t_factura and in_bar in (2, 6):
            base.add(buf, base.synth_hat(rng), t, gain=0.022, pan=0.6)

    # Crashes en las entradas
    for tc, g in ((t_build, 0.14), (t_regla, 0.16), (t_patrimonio, 0.22), (t_final, 0.20)):
        base.add(buf, base.synth_crash(2.0), tc, gain=g, pan=0.5)

    # Reloj de los primeros 10 minutos
    for k in range(20):
        t = 0.6 + k * 0.5
        if t >= min(t_build, 11.0):
            break
        base.add(buf, base.sfx_tick(), t, gain=0.10, pan=0.62)

    # Aire estéreo
    air = rng.standard_normal(len(buf)).astype(np.float32)
    air = np.convolve(air, np.ones(220) / 220, mode="same").astype(np.float32)
    air = np.concatenate([[0.0], np.diff(air)]).astype(np.float32)
    buf[:, 0] += air * 0.018
    buf[:, 1] += np.roll(air, 917) * 0.018

    # Fades globales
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
# Mezcla de SFX
# ---------------------------------------------------------------------------
def mix_sfx(timeline: dict, n: int) -> np.ndarray:
    sfx = np.zeros((n, 2), dtype=np.float32)
    cache = {}
    for ev in timeline["sfx"]:
        tipo, t0 = ev["tipo"], float(ev["start"])
        gain = float(ev.get("gain", 1.0))
        if tipo == "whoosh":
            x = cache.setdefault("whoosh", base.sfx_whoosh())
            base.add(sfx, x, t0 - 0.12, gain=0.22 * gain, pan=0.5)
        elif tipo == "riser":
            dur = float(ev.get("dur", 1.1))
            base.add(sfx, base.sfx_riser(dur), t0, gain=0.22 * gain, pan=0.5)
        elif tipo == "impact":
            base.add(sfx, base.sfx_impact(), t0, gain=0.55 * gain, pan=0.5)
        elif tipo == "pop":
            base.add(sfx, base.sfx_pop(), t0, gain=0.26 * gain, pan=0.45)
        elif tipo == "tick":
            base.add(sfx, base.sfx_tick(), t0, gain=0.16 * gain, pan=0.58)
        elif tipo == "ding":
            base.add(sfx, base.sfx_ding(), t0, gain=0.18 * gain, pan=0.5)
        elif tipo == "sparkle":
            base.add(sfx, base.sfx_sparkle(), t0, gain=0.18 * gain, pan=0.5)
        elif tipo == "step":
            base.add(sfx, base.sfx_step(), t0, gain=0.30 * gain, pan=0.5)
            base.add(sfx, cache.setdefault("pop_step", base.sfx_pop()), t0, gain=0.10 * gain, pan=0.55)
        elif tipo == "fallo":
            base.add(sfx, base.sfx_fallo(), t0, gain=0.18 * gain, pan=0.5)
        elif tipo == "coin":
            base.add(sfx, cache.setdefault("coin", sfx_coin()), t0, gain=0.30 * gain, pan=0.42)
        elif tipo == "paper":
            base.add(sfx, cache.setdefault("paper", sfx_paper()), t0, gain=0.34 * gain, pan=0.56)
    return sfx


# ---------------------------------------------------------------------------
# SRT y guion
# ---------------------------------------------------------------------------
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

    descripcion = {
        "gancho": "Notificación de nómina y reloj 08:00; el personaje entra caminando.",
        "gancho2": "Contador de 10 minutos en un anillo dorado.",
        "problema": "El sobre del sueldo se vacía en cinco tarjetas de gastos.",
        "gastos": "Facturas que salen volando: alquiler, servicios, gustos, salidas, deudas.",
        "problema2": "Hucha a cero; «casi nunca sobra».",
        "loop": "Ingresos y gastos suben en paralelo; bucle de carrera sin salida.",
        "factura": "Factura dorada «TÚ» sellada como prioridad número uno.",
        "sistema": "Tres pasos del sistema; el personaje camina por ellos.",
        "regla": "Anillo del 10 % y transferencia automática al fondo de libertad.",
        "fondo": "Frasco «fondo de libertad» que se llena de monedas; variante del 5 %.",
        "basicos": "Checklist de gastos básicos y monedas para disfrutar sin culpa.",
        "corte": "Sueldo −10 %: dos barras que se adaptan a tu favor.",
        "patrimonio": "Línea de patrimonio que sube mes tras mes con monedas.",
        "cierre": "El personaje camina hacia una puerta de luz.",
        "final": "Cierre de marca «1% más exitoso cada día» + CTA.",
    }
    lines = [
        "# Guion · «La regla de los primeros 10 minutos»",
        "",
        "Videos de Motivación · short vertical 9:16",
        "",
        f"Duración total: **{timeline['total']} s** · {W}×{H} · {FPS} fps · {timeline['totalFrames']} frames",
        f"Voz: `{base.VOZ['voice']}` (rate {base.VOZ['rate']}, pitch {base.VOZ['pitch']})",
        "",
        "| Plano | Tiempo | Tipo | Qué se ve | Voz / subtítulo |",
        "|---|---|---|---|---|",
    ]
    for sh in timeline["shots"]:
        voz = LIMPIAR.sub("", sh["sub"])
        lines.append(
            f"| {sh['id']} | {tc(sh['start'])}–{tc(sh['start'] + sh['dur'])} | {sh['tipo']} | "
            f"{descripcion.get(sh['tipo'], '')} | {voz} |"
        )
    lines += [
        "",
        "## Notas de audio",
        "- Música original 96 BPM, Am–F–C–G, con reloj en la intro y clímax desde «patrimonio».",
        "- SFX: monedas, billetes, ticks, impactos, risers y sparkles sintetizados con numpy.",
        "- Mezcla: voz centrada a -17 dB RMS; música y efectos por debajo; limitador tanh suave.",
        "",
        "## Notas visuales",
        "- Estilo de la casa: fondo casi negro, luz de foco, tipografía Bebas/Nunito y acentos dorados.",
        "- Personaje stickman 2D con relleno oscuro y contorno marfil (referencia de ciclo de caminata).",
        "- Infografías planas: tarjetas, anillo del 10 %, frasco de libertad, líneas y sellos.",
        "- Sin marcas de agua ni logotipos de terceros: cierre «1% más exitoso cada día».",
        "",
    ]
    txt = "\n".join(lines)
    (OUT / "guion-regla.md").write_text(txt, encoding="utf-8")
    (ROOT / "guion-regla.md").write_text(txt, encoding="utf-8")


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------
def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true", help="regenera las voces aunque exista caché")
    args = ap.parse_args()

    print("1) Voces (edge-tts)...")
    for bid, text, _, _ in GUION:
        base.synth_beat(bid, text, args.force)

    print("2) Midiendo duraciones...")
    voices, durations = {}, {}
    for bid, text, _, _ in GUION:
        x = base.load_voice(bid)
        voices[bid] = x
        durations[bid] = len(x) / SR
        print(f"  {bid:4s} {durations[bid]:5.2f}s  {LIMPIAR.sub('', text)[:58]}")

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

    write_wav(PUB / "regla.wav", mezcla[:voz_len])
    write_wav(OUT / "regla.wav", mezcla[:voz_len])
    write_wav(OUT / "regla-voz.wav", voz)
    write_wav(OUT / "regla-musica.wav", mm[:voz_len])

    def rms_db(x: np.ndarray) -> float:
        return 20 * math.log10(float(np.sqrt(np.mean(x ** 2) + 1e-12)) + 1e-12)

    print(
        f"   niveles RMS: mezcla {rms_db(mezcla[:voz_len]):.1f} dB · voz {rms_db(voz):.1f} dB · "
        f"música+sfx {rms_db(mm[:voz_len]):.1f} dB · pico {20 * math.log10(float(np.max(np.abs(mezcla))) + 1e-9):.1f} dB"
    )

    print("5) Escribiendo timeline, SRT y guion...")
    (ROOT / "src" / "timeline-regla.json").write_text(
        json.dumps(timeline, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    write_srt(timeline)
    write_guion(timeline)
    print("Listo.")


if __name__ == "__main__":
    main()
