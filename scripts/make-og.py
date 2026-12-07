from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
CREAM = (250, 244, 232)
WHITE = (255, 253, 248)
INK = (30, 58, 46)
MUTED = (95, 107, 94)
SAGE = (214, 235, 224)
GOLD = (201, 162, 74)
OUT = "/Users/santi/Desktop/psicopedagoga-ro/public/og.jpg"
PREV = "/Users/santi/Desktop/psicopedagoga-ro/public/previews"

img = Image.new("RGB", (W, H), CREAM)
d = ImageDraw.Draw(img)


def font(path, size, weight=None):
    f = ImageFont.truetype(path, size)
    if weight is not None:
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


display = "/tmp/prata.ttf"
body = "/tmp/sourcesans3.ttf"
hand = "/tmp/caveat.ttf"

d.text((72, 76), "PSICOPEDAGOGÍA · GERONTOLOGÍA", font=font(body, 13, 600), fill=MUTED)
d.text((64, 108), "Rocío García", font=font(display, 78), fill=INK)
d.rounded_rectangle([72, 216, 160, 219], radius=2, fill=GOLD)

sub = "Cuadernillos para acompañar el aprendizaje, la crianza y la memoria."
lines, current = [], ""
for word in sub.split():
    test = f"{current} {word}".strip()
    if d.textlength(test, font=font(body, 27)) <= 590:
        current = test
    else:
        lines.append(current)
        current = word
lines.append(current)
y = 250
for line in lines:
    d.text((72, y), line, font=font(body, 27), fill=MUTED)
    y += 38

d.text((72, 486), "Familias · Docentes · Adultos mayores · Profesionales", font=font(body, 15), fill=MUTED)
d.text((72, 524), "psicopedagoga.ro", font=font(body, 15, 600), fill=INK)
d.text((72, 566), "Para imprimir y usar", font=font(hand, 30), fill=(180, 83, 61))

# sage arch
arch = Image.new("RGBA", (W, H), (0, 0, 0, 0))
ad = ImageDraw.Draw(arch)
ax, ay, aw, ah = 676, 38, 470, 520
ad.ellipse([ax, ay, ax + aw, ay + aw], fill=SAGE + (255,))
ad.rectangle([ax, ay + aw // 2, ax + aw, ay + ah], fill=SAGE + (255,))
img = Image.alpha_composite(img.convert("RGBA"), arch)

# pages
page1 = Image.open(f"{PREV}/rutinas.png").convert("RGBA")
page2 = Image.open(f"{PREV}/memoria.png").convert("RGBA")
scale = 0.33
page1 = page1.resize((int(800 * scale), int(1035 * scale)), Image.LANCZOS).rotate(-3, expand=True, resample=Image.BICUBIC)
page2 = page2.resize((int(800 * scale), int(1035 * scale)), Image.LANCZOS).rotate(3, expand=True, resample=Image.BICUBIC)

# soft shadow blocks
shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
sd = ImageDraw.Draw(shadow)
sd.rounded_rectangle([730, 130, 730 + page1.width + 10, 130 + page1.height + 10], radius=6, fill=(30, 58, 46, 40))
sd.rounded_rectangle([850, 170, 850 + page2.width + 10, 170 + page2.height + 10], radius=6, fill=(30, 58, 46, 40))
img = Image.alpha_composite(img, shadow)
img.paste(page1, (724, 122), page1)
img.paste(page2, (844, 162), page2)

# gold pin and seal
d = ImageDraw.Draw(img)
d.ellipse([902, 54, 918, 70], fill=GOLD, outline=INK, width=1)
d.ellipse([1014, 486, 1082, 554], fill=GOLD, outline=INK, width=2)
d.text((1044, 512), "R", font=font(display, 26), fill=INK)

img.convert("RGB").save(OUT, quality=92, optimize=True)
print("saved", img.size)
