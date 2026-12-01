"""Buat versi kecil gambar (untuk srcset) + manifest src/data/images.json.

Jalankan ulang setiap kali menambah/mengganti gambar:  python3 scripts/make-variants.py
"""
import glob
import json
import os
import re

from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), '..', 'public')
TARGETS = {'food': [160, 320, 480], 'gallery': [400, 800], 'vip': [400, 640], 'romantic': [400, 640]}
# hanya akhiran lebar varian yang kita buat (jangan sampai cocok dengan nama seperti poster-vip-1.webp)
WIDTHS = sorted({w for ws in TARGETS.values() for w in ws})
VARIANT = re.compile(r'-(' + '|'.join(map(str, WIDTHS)) + r')\.webp$')

manifest = {}
for folder, widths in TARGETS.items():
    for old in glob.glob(os.path.join(ROOT, folder, '*.webp')):
        if VARIANT.search(os.path.basename(old)):
            os.remove(old)
    for path in sorted(glob.glob(os.path.join(ROOT, folder, '*.webp'))):
        name = os.path.basename(path)
        if VARIANT.search(name):
            os.remove(path)  # varian lama: dibuat ulang di bawah
            continue
        im = Image.open(path)
        src = f'/{folder}/{name}'
        variants = []
        for w in widths:
            if im.width <= w * 1.15:
                continue
            out = path[:-5] + f'-{w}.webp'
            h = round(im.height * w / im.width)
            im.resize((w, h), Image.LANCZOS).save(out, 'WEBP', quality=78, method=6)
            variants.append([src[:-5] + f'-{w}.webp', w])
        manifest[src] = {'w': im.width, 'v': variants}

out = os.path.join(os.path.dirname(__file__), '..', 'src', 'data', 'images.json')
with open(out, 'w') as f:
    json.dump(manifest, f, separators=(',', ':'))
print(len(manifest), 'gambar,', sum(len(m['v']) for m in manifest.values()), 'varian')
