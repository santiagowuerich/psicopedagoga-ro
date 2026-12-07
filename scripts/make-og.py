from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1200, 630
BG = (251, 247, 241)
INK = (42, 37, 33)
MUTED = (106, 98, 91)
ACCENT = (11, 110, 117)
BUTTER = (242, 181, 68)
HEADING = (18, 59, 58)
WHITE = (255, 255, 255)
OUT = "/Users/santi/Desktop/psicopedagoga-ro/public/og.jpg"
PREV = "/Users/santi/Desktop/psicopedagoga-ro/public/previews"

img = Image.new("RGB", (W, H), BG)
d = ImageDraw.Draw(img)


def font(path, size, weight=None):
    f = ImageFont.truetype(path, size)
    if weight:
        try:
            axes = f.get_variation_axes()
            values = []
            for axis in axes:
                name = (axis.get("name") if isinstance(axis, dict) else getattr(axis, "name", "")) or ""
                default = axis.get("default") if isinstance(axis, dict) else getattr(axis, "default", 0)
                values.append(weight if str(name).lower() in ("weight", "wght") else default)
            f.set_variation_by_axes(values)
        except Exception:
            pass
    return f


display = "/System/Library/Fonts/SFNSRounded.ttf"
body = "/System/Library/Fonts/SFNS.ttf"

d.text((72, 74), "PSICOPEDAGOGÍA  ·  GERONTOLOGÍA", font=font(body, 17, 600), fill=ACCENT)
d.text((64, 106), "Rocío García", font=font(display, 76, 600), fill=HEADING)
d.rounded_rectangle([72, 206, 150, 211], radius=3, fill=ACCENT)

sub = "Cuadernillos PDF para acompañar el aprendizaje, la crianza y la memoria."
lines, current = [], ""
for word in sub.split():
    test = f"{current} {word}".strip()
    if d.textlength(test, font=font(body, 28)) <= 610:
        current = test
    else:
        lines.append(current)
        current = word
lines.append(current)
y = 244
for line in lines:
    d.text((72, y), line, font=font(body, 28), fill=MUTED)
    y += 40

d.text((72, 500), "Familias  ·  Docentes  ·  Adultos mayores  ·  Profesionales", font=font(body, 16, 500), fill=MUTED)
d.text((72, 538), "psicopedagoga.ro", font=font(body, 16, 600), fill=INK)

# right pages with soft shadow
stage = Image.new("RGBA", (W, H), (0, 0, 0, 0))
shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
sd = ImageDraw.Draw(shadow)


def page(name, angle, scale, x, y):
    im = Image.open(f"{PREV}/{name}").convert("RGBA")
    im = im.resize((int(800 * scale), int(1035 * scale)), Image.LANCZOS)
    im = im.rotate(angle, expand=True, resample=Image.BICUBIC)
    # border
    b = Image.new("RGBA", (im.width + 2, im.height + 2), (210, 210, 215, 255))
    b.paste(im, (1, 1))
    im = b
    sd.rounded_rectangle([x, y, x + im.width, y + im.height], radius=8, fill=(0, 0, 0, 55))
    stage.alpha_composite(im, (x, y))
    return im


shadow = shadow.filter(ImageFilter.GaussianBlur(16))
# blank shadow first: draw pages on shadow after knowing positions
# redo with positions
page1_w, page2_w = int(800 * 0.45), int(800 * 0.45)
# sizes after rotation are approximate; place manually
page("rutinas.png", -5, 0.36, 790, 112)
page("aula.png", 4, 0.36, 910, 150)

# shadow needs to be under the pages; rebuild composition
comp = Image.new("RGBA", (W, H), (0, 0, 0, 0))
sd = ImageDraw.Draw(comp)
# place shadow rectangles under the same positions with a blur later
tmp = Image.new("RGBA", (W, H), (0, 0, 0, 0))
tmp_d = ImageDraw.Draw(tmp)
# approximate boxes
tmp_d.rounded_rectangle([792, 116, 792 + 300, 116 + 390], radius=10, fill=(0, 0, 0, 50))
tmp_d.rounded_rectangle([912, 154, 912 + 300, 154 + 390], radius=10, fill=(0, 0, 0, 50))
tmp = tmp.filter(ImageFilter.GaussianBlur(18))
img = Image.alpha_composite(img.convert("RGBA"), tmp)
img = Image.alpha_composite(img, stage)
img = img.convert("RGB")

# small PDF chip
chip = "PDF"
cf = font(body, 13, 700)
cx, cy = 1040, 520
cw = d.textlength(chip, font=cf) + 26
d = ImageDraw.Draw(img)
d.rounded_rectangle([cx, cy, cx + cw, cy + 30], radius=15, fill=BUTTER)
d.text((cx + 13, cy + 8), chip, font=cf, fill=INK)

img.save(OUT, quality=92, optimize=True)
print("saved", img.size)
