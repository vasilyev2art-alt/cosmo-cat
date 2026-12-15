import os
import re
import numpy as np
from PIL import Image

RAW_DIR = "raw_img"
OUT_DIR = "img"

TOLERANCE = 115.0
SOFTNESS = 35.0
PADDING = 4
MAX_HERO_SIZE = 600   # для cat, dog, bird, worm
MAX_ITEM_SIZE = 256   # для gear и pet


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

        norm_out = out_path.replace("\\", "/")
    is_small_item = os.path.basename(out_path).startswith(("gear", "pet", "bag", "gift", "lightning")) or norm_out.startswith("minigames/")
    max_side = MAX_ITEM_SIZE if is_small_item else MAX_HERO_SIZE
    if max(result.size) > max_side:
        result.thumbnail((max_side, max_side), Image.Resampling.LANCZOS)


    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    result.save(out_path, "WEBP", quality=90, method=6)
    print(f"Готово ({result.size[0]}x{result.size[1]}): {img_path} -> {out_path}")


MINIGAME_FOLDERS = ("flight", "crash", "jump")
DIRECT_ROOT_FOLDERS = ("boosts",)


def process_minigame_dir(src_dir, dst_dir, valid_exts):
    if not os.path.isdir(src_dir):
        return
    files = sorted(
        [f for f in os.listdir(src_dir) if f.lower().endswith(valid_exts)],
        key=natural_key
    )
    for filename in files:
        in_file = os.path.join(src_dir, filename)
        base_name = os.path.splitext(filename)[0]
        out_file = os.path.join(dst_dir, f"{base_name}.webp")
        if os.path.exists(out_file) and os.path.getmtime(out_file) >= os.path.getmtime(in_file):
            continue
        remove_green_screen(in_file, out_file)


def main():
    valid_exts = (".png", ".jpg", ".jpeg", ".webp", ".jfif", ".bmp")

    # 1. Проверяем зеркальные папки minigames/<имя>/raw_img -> minigames/<имя>/img
    if os.path.isdir("minigames"):
        for game_name in sorted(os.listdir("minigames"), key=natural_key):
            mg_raw = os.path.join("minigames", game_name, "raw_img")
            mg_out = os.path.join("minigames", game_name, "img")
            process_minigame_dir(mg_raw, mg_out, valid_exts)

    if not os.path.exists(RAW_DIR):
        return

    os.makedirs(OUT_DIR, exist_ok=True)

    for category in sorted(os.listdir(RAW_DIR), key=natural_key):
        cat_path = os.path.join(RAW_DIR, category)
        if not os.path.isdir(cat_path):
            continue

              # 2. Если папка в raw_img называется flight / crash / jump — сохраняем в minigames/<имя>/img с исходными именами
        if category.lower() in MINIGAME_FOLDERS:
            mg_out = os.path.join("minigames", category.lower(), "img")
            process_minigame_dir(cat_path, mg_out, valid_exts)
            continue

        # 2.1. Папка boosts -> сохраняем в img/ с исходными именами (bag.webp, gift.webp, lightning.webp)
        if category.lower() in DIRECT_ROOT_FOLDERS:
            process_minigame_dir(cat_path, OUT_DIR, valid_exts)
            continue

        # 3. Обычные категории основного кликера (Cat, Dog, gear, pet и т.д.)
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

            if os.path.exists(out_file) and os.path.getmtime(out_file) >= os.path.getmtime(in_file):
                continue

            remove_green_screen(in_file, out_file)



if __name__ == "__main__":
    main()
