"""Envía a Telegram un pack de imágenes de personajes (media group de hasta 10).

Uso:
    python scripts/enviar_personajes.py                # envía entrega/personajes/*
    python scripts/enviar_personajes.py --dry-run      # solo verifica el grupo
    python scripts/enviar_personajes.py --dir entrega/nova --caption "..."

Lee TELEGRAM_BOT_TOKEN y TELEGRAM_CHAT_ID del entorno. Nunca imprime el token.
"""
from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CARPETA = RAIZ / "entrega" / "personajes"
EXTENSIONES = {".jpg", ".jpeg", ".png", ".webp"}
CAPTION = (
    "✨ *Pack de personajes · Videos de Motivación*\n"
    "10 ilustraciones del stickman para portadas, fondos y miniaturas.\n"
    "🎯 1% más exitoso cada día"
)


def archivos(carpeta: Path = CARPETA) -> list[Path]:
    if not carpeta.is_dir():
        return []
    return sorted(p for p in carpeta.iterdir() if p.suffix.lower() in EXTENSIONES)


def construir_media(lote: list[Path], caption: str) -> str:
    media = []
    for i, p in enumerate(lote):
        item = {"type": "photo", "media": f"attach://f{i}"}
        if i == 0 and caption:
            item["caption"] = caption
            item["parse_mode"] = "Markdown"
        media.append(item)
    return json.dumps(media, ensure_ascii=False)


def enviar(lote: list[Path], caption: str) -> dict:
    token = os.environ.get("TELEGRAM_BOT_TOKEN", "")
    chat = os.environ.get("TELEGRAM_CHAT_ID", "")
    if not token or not chat:
        raise SystemExit("Faltan TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID en el entorno")

    cmd = [
        "curl", "-sS", "--fail-with-body", "-X", "POST",
        f"https://api.telegram.org/bot{token}/sendMediaGroup",
        "-F", f"chat_id={chat}",
        "-F", f"media={construir_media(lote, caption)}",
    ]
    for i, p in enumerate(lote):
        cmd += ["-F", f"f{i}=@{p}"]
    res = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    salida = res.stdout.strip() or res.stderr.strip()
    if res.returncode != 0:
        raise SystemExit(f"curl falló ({res.returncode}): {salida[:400]}")
    try:
        data = json.loads(salida)
    except json.JSONDecodeError:
        raise SystemExit(f"Respuesta no JSON de Telegram: {salida[:400]}")
    if not data.get("ok"):
        raise SystemExit(f"Telegram rechazó el envío: {salida[:400]}")
    return data


def main() -> None:
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass
    parser = argparse.ArgumentParser(description="Envía un pack de ilustraciones a Telegram.")
    parser.add_argument("--dir", default=str(CARPETA), help="Carpeta con las imágenes (por defecto entrega/personajes).")
    parser.add_argument("--caption", default=CAPTION, help="Pie del álbum (Markdown).")
    parser.add_argument("--dry-run", action="store_true", help="Solo muestra el grupo sin enviarlo.")
    args = parser.parse_args()

    carpeta = Path(args.dir)
    if not carpeta.is_absolute():
        carpeta = RAIZ / carpeta
    caption = args.caption
    seco = args.dry_run
    lista = archivos(carpeta)
    if len(lista) != 10:
        print(f"Aviso: hay {len(lista)} imágenes en {carpeta} (se esperaban 10).")
    if not lista:
        raise SystemExit("No hay imágenes que enviar")

    lotes = [lista[i : i + 10] for i in range(0, len(lista), 10)]
    for n, lote in enumerate(lotes):
        print(f"Lote {n + 1}/{len(lotes)}: {len(lote)} imágenes ({carpeta})")
        for p in lote:
            print(f"  - {p.name} ({p.stat().st_size // 1024} KB)")
        print("  media:", construir_media(lote, caption if n == 0 else ""))
        if seco:
            continue
        data = enviar(lote, caption if n == 0 else "")
        print(f"  Telegram OK · mensajes: {len(data.get('result', []))}")
    print("LISTO", "(dry-run)" if seco else "· enviado a Telegram")


if __name__ == "__main__":
    main()
