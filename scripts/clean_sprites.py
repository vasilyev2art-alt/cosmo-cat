import os
import glob
import numpy as np
from PIL import Image

RAW_DIR = "raw_img"
OUT_DIR = "img"

# Настройки хромакея (под ваш кислотно-зеленый фон)
TOLERANCE = 115.0
SOFTNESS = 35.0
PADDING = 4

def remove_green_screen(img_path, out_path):
    img = Image.open(img_path).convert("RGBA")
    data = np.array(img, dtype=np.float32)

    # Берем эталон зеленого цвета из левого верхнего угла (0, 0)
    bg_color = data[0, 0, :3]

    # Считаем цветовое расстояние каждого пикселя до фона
    diff = data[:, :, :3] - bg_color
    dist = np.sqrt(np.sum(diff ** 2, axis=2))

    alpha = data[:, :, 3].copy()

    # 1. Полностью убираем фон (и снаружи, и между лапами)
    bg_mask = dist < TOLERANCE
    alpha[bg_mask] = 0

    # 2. Плавное сглаживание краев (Anti-aliasing) + Despill (убираем зеленый ореол)
    edge_mask = (dist >= TOLERANCE) & (dist < TOLERANCE + SOFTNESS)
    alpha[edge_mask] = ((dist[edge_mask] - TOLERANCE) / SOFTNESS) * 255.0

    # Подавляем зеленый оттенок на границе контура
    r, g, b = data[:, :, 0], data[:, :, 1], data[:, :, 2]
    max_rb = np.maximum(r, b)
    spill_mask = edge_mask & (g > max_rb)
    data[spill_mask, 1] = max_rb[spill_mask]

    data[:, :, 3] = np.clip(alpha, 0, 255)
    result = Image.fromarray(data.astype(np.uint8), "RGBA")

    # 3. Авто-обрезка лишней пустоты вокруг персонажа
    bbox = result.getbbox()
    if bbox:
        w, h = result.size
        left = max(0, bbox[0] - PADDING)
        top = max(0, bbox[1] - PADDING)
        right = min(w, bbox[2] + PADDING)
        bottom = min(h, bbox[3] + PADDING)
        result = result.crop((left, top, right, bottom))

    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    result.save(out_path, "WEBP", quality=92, method=6)
    print(f"Готово: {img_path} -> {out_path}")

def main():
    if not os.path.exists(RAW_DIR):
        print("Папка raw_img не найдена.")
        return

    os.makedirs(OUT_DIR, exist_ok=True)
    valid_exts = (".png", ".jpg", ".jpeg", ".webp")

    # Проходим по подпапкам (cat, rebirth, pet, gear и т.д.)
    for category in sorted(os.listdir(RAW_DIR)):
        cat_path = os.path.join(RAW_DIR, category)
        if not os.path.isdir(cat_path):
            continue

        files = sorted([
            f for f in os.listdir(cat_path)
            if f.lower().endswith(valid_exts)
        ])

        for idx, filename in enumerate(files, start=1):
            in_file = os.path.join(cat_path, filename)
            out_file = os.path.join(OUT_DIR, f"{category}{idx}.webp")
            remove_green_screen(in_file, out_file)

if __name__ == "__main__":
    main()
