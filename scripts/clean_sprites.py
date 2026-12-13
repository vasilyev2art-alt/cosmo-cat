import os
import re
import numpy as np
from PIL import Image

RAW_DIR = "raw_img"
OUT_DIR = "img"

TOLERANCE = 115.0
SOFTNESS = 35.0
PADDING = 4

def natural_key(text):
    return [int(c) if c.isdigit() else c.lower() for c in re.split(r'(\d+)', text)]

def remove_green_screen(img_path, out_path):
    img = Image.open(img_path).convert("RGBA")
    data = np.array(img, dtype=np.float32)

    bg_color = data[0, 0, :3]
    diff = data[:, :, :3] - bg_color
    dist = np.sqrt(np.sum(diff ** 2, axis=2))

    alpha = data[:, :, 3].copy()

    bg_mask = dist < TOLERANCE
    alpha[bg_mask] = 0

    edge_mask = (dist >= TOLERANCE) & (dist < TOLERANCE + SOFTNESS)
    alpha[edge_mask] = ((dist[edge_mask] - TOLERANCE) / SOFTNESS) * 255.0

    r, g, b = data[:, :, 0], data[:, :, 1], data[:, :, 2]
    max_rb = np.maximum(r, b)
    spill_mask = edge_mask & (g > max_rb)
    data[spill_mask, 1] = max_rb[spill_mask]

    data[:, :, 3] = np.clip(alpha, 0, 255)
    result = Image.fromarray(data.astype(np.uint8), "RGBA")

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
        return

    os.makedirs(OUT_DIR, exist_ok=True)
    for old_file in os.listdir(OUT_DIR):
        if old_file.endswith(".webp"):
            os.remove(os.path.join(OUT_DIR, old_file))

    
    valid_exts = (".png", ".jpg", ".jpeg", ".webp", ".jfif", ".bmp")

    for category in sorted(os.listdir(RAW_DIR), key=natural_key):
        cat_path = os.path.join(RAW_DIR, category)
        if not os.path.isdir(cat_path):
            continue

        files = sorted(
            [f for f in os.listdir(cat_path) if f.lower().endswith(valid_exts)],
            key=natural_key
        )

        prefix = category.lower()
        action_suffix = ""
        if "_" in prefix:
            prefix, action = prefix.split("_", 1)
            action_suffix = f"_{action}"

        for idx, filename in enumerate(files, start=1):
            in_file = os.path.join(cat_path, filename)
            num_match = re.search(r'(\d+)', filename)
            file_num = int(num_match.group(1)) if num_match else idx
            out_file = os.path.join(OUT_DIR, f"{prefix}{file_num}{action_suffix}.webp")
            remove_green_screen(in_file, out_file)


if __name__ == "__main__":
    main()
