import os
from PIL import Image, ImageDraw

def create_rounded_mask(size, radius):
    factor = 4
    large_size = (size[0] * factor, size[1] * factor)
    large_radius = radius * factor
    mask = Image.new('L', large_size, 0)
    draw = ImageDraw.Draw(mask)
    draw.rounded_rectangle([(0, 0), large_size], radius=large_radius, fill=255)
    return mask.resize(size, Image.Resampling.LANCZOS)

def main():
    orig_path = os.path.join('public', 'images', 'logo-original.png')
    im_orig = Image.open(orig_path)
    emblem = im_orig.crop((37, 42, 312, 442))

    text = im_orig.crop((502, 81, 1552, 390))
    line1 = text.crop((0, 0, text.width, 212))
    line1 = line1.crop(line1.getbbox())
    line2 = text.crop((0, 248, text.width, text.height))
    line2 = line2.crop(line2.getbbox())

    size = (1000, 1000)
    bg_color = (11, 19, 32, 255) # Dark navy #0B1320
    cyan_border = (109, 167, 191, 80)
    radius = 125

    corner_mask = create_rounded_mask(size, radius)

    # 1. Emblem Logo (Favicon / App Icon style 1000x1000)
    logo_emblem = Image.new('RGBA', size, bg_color)
    draw = ImageDraw.Draw(logo_emblem)
    draw.rounded_rectangle([(4, 4), (995, 995)], radius=radius, outline=cyan_border, width=8)
    logo_emblem.putalpha(corner_mask)

    target_h = 680
    target_w = int(emblem.width * (target_h / emblem.height))
    emblem_resized = emblem.resize((target_w, target_h), Image.Resampling.LANCZOS)
    off_x = (1000 - target_w) // 2
    off_y = (1000 - target_h) // 2
    logo_emblem.paste(emblem_resized, (off_x, off_y), emblem_resized)

    out1 = os.path.join('public', 'images', 'logo-1000x1000.png')
    logo_emblem.save(out1, 'PNG')
    print('Saved:', out1, os.path.exists(out1), os.path.getsize(out1))

    out1_badge = os.path.join('public', 'images', 'mask-logo-badge-1000x1000.png')
    logo_emblem.save(out1_badge, 'PNG')

    # 2. Stacked Logo (Emblem + MASK + CONTROL SYSTEMS)
    logo_stacked = Image.new('RGBA', size, bg_color)
    draw_s = ImageDraw.Draw(logo_stacked)
    draw_s.rounded_rectangle([(4, 4), (995, 995)], radius=radius, outline=cyan_border, width=8)
    logo_stacked.putalpha(corner_mask)

    s_emb_h = 420
    s_emb_w = int(emblem.width * (s_emb_h / emblem.height))
    s_emb_resized = emblem.resize((s_emb_w, s_emb_h), Image.Resampling.LANCZOS)

    s_l1_w = 640
    s_l1_h = int(line1.height * (s_l1_w / line1.width))
    s_l1_resized = line1.resize((s_l1_w, s_l1_h), Image.Resampling.LANCZOS)

    s_l2_w = 640
    s_l2_h = int(line2.height * (s_l2_w / line2.width))
    s_l2_resized = line2.resize((s_l2_w, s_l2_h), Image.Resampling.LANCZOS)

    total_content_h = s_emb_h + 45 + s_l1_h + 25 + s_l2_h
    start_y = (1000 - total_content_h) // 2

    logo_stacked.paste(s_emb_resized, ((1000 - s_emb_w) // 2, start_y), s_emb_resized)
    logo_stacked.paste(s_l1_resized, ((1000 - s_l1_w) // 2, start_y + s_emb_h + 45), s_l1_resized)
    logo_stacked.paste(s_l2_resized, ((1000 - s_l2_w) // 2, start_y + s_emb_h + 45 + s_l1_h + 25), s_l2_resized)

    out2 = os.path.join('public', 'images', 'mask-logo-stacked-1000x1000.png')
    logo_stacked.save(out2, 'PNG')
    print('Saved:', out2, os.path.exists(out2), os.path.getsize(out2))

    # 3. Square Logo (Full-bleed square, unclipped corners for circular profile crops)
    logo_square = Image.new('RGBA', size, bg_color)
    logo_square.paste(emblem_resized, (off_x, off_y), emblem_resized)
    out3 = os.path.join('public', 'images', 'mask-logo-square-1000x1000.png')
    logo_square.save(out3, 'PNG')
    print('Saved:', out3, os.path.exists(out3), os.path.getsize(out3))

    # Also copy to artifacts dir for easy preview in chat
    artifact_dir = r'C:\Users\PC\.gemini\antigravity\brain\4208d442-ad62-4ab2-96a0-bc8e6cf99db3'
    import shutil
    shutil.copy(out1, os.path.join(artifact_dir, 'logo-1000x1000.png'))
    shutil.copy(out2, os.path.join(artifact_dir, 'mask-logo-stacked-1000x1000.png'))
    shutil.copy(out3, os.path.join(artifact_dir, 'mask-logo-square-1000x1000.png'))
    print('Copied all to artifact directory!')

if __name__ == '__main__':
    main()
