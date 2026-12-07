from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
COBALT = (31, 53, 224)
CORAL = (255, 90, 60)
BUTTER = (255, 216, 77)
INK = (11, 18, 61)
WHITE = (255, 255, 255)
OUT = "/Users/santi/Desktop/psicopedagoga-ro/public/og.jpg"
PREV = "/Users/santi/Desktop/psicopedagoga-ro/public/previews"

img = Image.new("RGB", (W, H), COBALT)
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


display = "/tmp/bricolage.ttf"
body = "/tmp/dmsans.ttf"
mono = "/tmp/spacemono.ttf"
mono_bold = "/tmp/spacemono-bold.ttf"

d.text((72, 74), "PSICOPEDAGOGÍA · GERONTOLOGÍA", font=font(mono_bold, 15), fill=BUTTER)
d.text((64, 108), "Rocío García", font=font(display, 82, 800), fill=WHITE)
d.rounded_rectangle([72, 214, 160, 222], radius=3, fill=BUTTER)

sub = "Cuadernillos PDF para acompañar el aprendizaje, la crianza y la memoria."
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
    d.text((72, y), line, font=font(body, 27), fill=(235, 238, 255))
    y += 38

d.text((72, 486), "Familias · Docentes · Adultos mayores · Profesionales", font=font(body, 16), fill=(215, 220, 250))
d.text((72, 532), "psicopedagoga.ro", font=font(mono_bold, 15), fill=BUTTER)

# pages on the right with a hard shadow
page1 = Image.open(f"{PREV}/rutinas.png").convert("RGBA")
page2 = Image.open(f"{PREV}/aula.png").convert("RGBA")
scale = 0.37
page1 = page1.resize((int(800 * scale), int(1035 * scale)), Image.LANCZOS).rotate(-5, expand=True, resample=Image.BICUBIC)
page2 = page2.resize((int(800 * scale), int(1035 * scale)), Image.LANCZOS).rotate(4, expand=True, resample=Image.BICUBIC)

# hard offset blocks behind the pages
d.rounded_rectangle([716, 108, 716 + page1.width + 10, 108 + page1.height + 10], radius=10, fill=INK)
d.rounded_rectangle([882, 154, 882 + page2.width + 10, 154 + page2.height + 10], radius=10, fill=INK)
img.paste(page1, (708, 100), page1)
img.paste(page2, (874, 146), page2)

# border around pages (draw after paste is hard with rotation; skip, white edge is enough)

# sticker
sticker = Image.new("RGBA", (190, 64), (0, 0, 0, 0))
sd = ImageDraw.Draw(sticker)
sd.rounded_rectangle([0, 0, 189, 63], radius=12, fill=CORAL, outline=INK, width=3)
sd.text((16, 18), "4 PDF", font=font(mono_bold, 19), fill=INK)
sticker = sticker.rotate(-4, expand=True, resample=Image.BICUBIC)
img.paste(sticker, (1000, 500), sticker)

img.save(OUT, quality=92, optimize=True)
print("saved", img.size)
