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

        # 2.2. Папка sheets обрабатывается отдельно в process_sprite_sheets()
        if category.lower() == "sheets":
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



    process_sprite_sheets()
    print("Готово! Все спрайты и листы успешно обработаны.")


def process_sprite_sheets():
    sheets_dir = os.path.join(RAW_DIR, "sheets")
    if not os.path.exists(sheets_dir):
        return

    sheet_map = {
        "ships_base": (2, 3, [
            "minigames/flight/img/ship1.webp", "minigames/flight/img/ship2.webp",
            "minigames/flight/img/ship3.webp", "minigames/flight/img/ship4.webp",
            "minigames/flight/img/ship5.webp", "minigames/flight/img/ship6.webp"
        ]),
        "ships_evo": (2, 3, [
            "minigames/flight/img/ship1_evo.webp", "minigames/flight/img/ship2_evo.webp",
            "minigames/flight/img/ship3_evo.webp", "minigames/flight/img/ship4_evo.webp",
            "minigames/flight/img/ship5_evo.webp", "minigames/flight/img/ship6_evo.webp"
        ]),
        "boss_ships": (2, 4, [
            "minigames/flight/img/boss1.webp", "minigames/flight/img/boss2.webp",
            "minigames/flight/img/boss3.webp", "minigames/flight/img/boss4.webp",
            "minigames/flight/img/boss5.webp", "minigames/flight/img/boss6.webp",
            "minigames/flight/img/boss7.webp", "minigames/flight/img/boss8.webp"
        ]),
        "items_main": (2, 3, [
            "minigames/jump/img/coin.webp", "minigames/flight/img/crystal.webp",
            "minigames/flight/img/clock.webp", "minigames/flight/img/energy.webp",
            "img/gift.webp", "img/wormhole.webp"
        ]),
               "items_props": (2, 3, [
            "minigames/tir/img/crown.webp", "minigames/tir/img/bomb.webp",
            "minigames/curling/img/disk.webp", "minigames/tir/img/ufo.webp",
            "img/flask.webp", "img/lab.webp"
        ]),
        "fx_planets": (2, 3, [
            "minigames/crash/img/boom.webp", "minigames/flight/img/boom2.webp",
            "img/planet1.webp", "img/planet2.webp",
            "minigames/flight/img/slime1.webp", "minigames/flight/img/slime2.webp"
        ])
    }

    for fname in os.listdir(sheets_dir):
        stem = os.path.splitext(fname)[0].lower()
        if stem not in sheet_map:
            continue
        cols, rows, targets = sheet_map[stem]
        src_path = os.path.join(sheets_dir, fname)
        try:
            sheet_img = Image.open(src_path).convert("RGBA")
            w, h = sheet_img.size
            cw, ch = w // cols, h // rows
            idx = 0
            for r in range(rows):
                for c in range(cols):
                    if idx >= len(targets):
                        break
                    crop = sheet_img.crop((c * cw, r * ch, (c + 1) * cw, (r + 1) * ch))
                    arr = np.array(crop, dtype=np.float32)
                    R, G, B, A = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2], arr[:, :, 3]
                    green_mask = (G > 135) & (G > R * 1.25) & (G > B * 1.25)
                    arr[green_mask, 3] = 0
                    spill_mask = (~green_mask) & (G > np.maximum(R, B))
                    arr[spill_mask, 1] = np.maximum(R[spill_mask], B[spill_mask])
                    cleaned = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
                    bbox = cleaned.getbbox()
                    if bbox:
                        cleaned = cleaned.crop(bbox)
                    cleaned.thumbnail((256, 256), Image.Resampling.LANCZOS)
                    out_full = targets[idx]
                    os.makedirs(os.path.dirname(out_full), exist_ok=True)
                    cleaned.save(out_full, "WEBP", quality=92, method=6)
                    print(f"[SHEET OK] {fname} -> {targets[idx]}")
                    idx += 1

        except Exception as e:
            print(f"[SHEET ERR] {fname}: {e}")


if __name__ == "__main__":
    main()

