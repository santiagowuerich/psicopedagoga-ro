from PIL import Image, ImageDraw, ImageFont
import os

W, H = 800, 1035
INK = (29, 29, 31)
MUTED = (110, 110, 115)
LINE = (210, 210, 215)
SOFT = (245, 245, 247)
WHITE = (255, 255, 255)
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "previews")
os.makedirs(OUT, exist_ok=True)

DISPLAY = "/System/Library/Fonts/SFNSRounded.ttf"
BODY = "/System/Library/Fonts/SFNS.ttf"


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


def wrap(draw, text, f, max_width):
    words = text.split()
    lines, current = [], ""
    for word in words:
        test = f"{current} {word}".strip()
        if draw.textlength(test, font=f) <= max_width:
            current = test
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def page_base(accent):
    img = Image.new("RGB", (W, H), WHITE)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([56, 56, W - 56, 226], radius=26, fill=accent)
    d.text((84, 82), "CUADERNILLO", font=font(BODY, 15, 700), fill=(255, 255, 255))
    d.text((84, 108), "Rocío García", font=font(DISPLAY, 15, 600), fill=(230, 240, 240))
    return img, d


def footer(d, number, accent):
    d.line([56, 968, W - 56, 968], fill=LINE, width=1)
    d.text((56, 986), "Rocío García · Muestra", font=font(BODY, 12), fill=MUTED)
    d.text((W - 84, 986), f"{number:02d}", font=font(DISPLAY, 12, 600), fill=accent)


def checkbox(d, x, y, size=16, color=LINE):
    d.rounded_rectangle([x, y, x + size, y + size], radius=3, outline=color, width=2)


def writing_lines(d, x, y, width, count, gap=28):
    for i in range(count):
        d.line([x, y + i * gap, x + width, y + i * gap], fill=LINE, width=1)


def rutinas():
    accent = (11, 110, 117)
    img, d = page_base(accent)
    d.text((84, 132), "Rutinas que sostienen", font=font(DISPLAY, 40, 600), fill=WHITE)
    d.text((84, 184), "Agenda visual de la semana", font=font(BODY, 18), fill=(240, 245, 245))

    d.text((56, 278), "Agenda de la semana", font=font(DISPLAY, 25, 600), fill=INK)
    d.text((56, 314), "Marcá cada momento del día. Anticipar reduce la incertidumbre.", font=font(BODY, 14), fill=MUTED)

    x0, y0 = 56, 360
    col_day = 112
    d.rounded_rectangle([x0, y0, W - 56, y0 + 332], radius=14, outline=LINE, width=1)
    days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"]
    for i, day in enumerate(days):
        y = y0 + 22 + i * 62
        d.text((x0 + 20, y), day, font=font(BODY, 15, 600), fill=INK)
        for j in range(2):
            cx = x0 + col_day + 14 + j * 270
            checkbox(d, cx, y + 1)
            d.line([cx + 28, y + 9, cx + 210, y + 9], fill=LINE, width=1)
        if i < len(days) - 1:
            d.line([x0 + 16, y + 38, W - 72, y + 38], fill=(238, 238, 240), width=1)

    d.rounded_rectangle([56, 722, W - 56, 900], radius=16, fill=SOFT)
    d.text((80, 744), "Acuerdos de la familia", font=font(DISPLAY, 20, 600), fill=INK)
    writing_lines(d, 80, 790, W - 160, 3, 30)
    d.text((80, 866), "Una rutina previsible también es una forma de cuidado.", font=font(BODY, 12), fill=MUTED)
    footer(d, 1, accent)
    img.save(os.path.join(OUT, "rutinas.png"), optimize=True)


def memoria():
    accent = (79, 70, 229)
    img, d = page_base(accent)
    d.text((84, 132), "Memoria viva", font=font(DISPLAY, 40, 600), fill=WHITE)
    d.text((84, 184), "Estimulación cognitiva para adultos mayores", font=font(BODY, 18), fill=(240, 245, 245))

    d.text((56, 278), "Actividad 1", font=font(DISPLAY, 25, 600), fill=INK)
    d.text((56, 314), "Leé la consigna y escribí tu respuesta. No hay apuro.", font=font(BODY, 14), fill=MUTED)

    cards = [
        ("Recordá", "Escribí tres cosas que hiciste esta mañana."),
        ("Atención", "Marcá los números que se repiten en la lista."),
        ("Lenguaje", "Nombrá cinco objetos de la cocina."),
        ("Memoria", "¿Qué palabra viste primero en esta página?"),
        ("Orientación", "Escribí el día, el mes y el año de hoy."),
        ("Cálculo", "Resolvé: 24 + 13 = ______"),
    ]
    x0, y0 = 56, 360
    card_w, card_h = 330, 128
    for i, (title, copy) in enumerate(cards):
        x = x0 + (i % 2) * (card_w + 28)
        y = y0 + (i // 2) * (card_h + 22)
        d.rounded_rectangle([x, y, x + card_w, y + card_h], radius=14, outline=LINE, width=1)
        d.text((x + 18, y + 16), title, font=font(DISPLAY, 18, 600), fill=INK)
        for line in wrap(d, copy, font(BODY, 12), card_w - 36)[:3]:
            d.text((x + 18, y + 48), line, font=font(BODY, 12), fill=MUTED)
            y += 18
        writing_lines(d, x + 18, y + 8, card_w - 36, 1, 22)

    d.rounded_rectangle([56, 808, W - 56, 900], radius=14, fill=SOFT)
    d.text((76, 826), "Palabras de hoy", font=font(DISPLAY, 17, 600), fill=INK)
    d.text((76, 858), "Escribí una palabra que empiece con cada letra: A · C · M · P", font=font(BODY, 12), fill=MUTED)
    footer(d, 2, accent)
    img.save(os.path.join(OUT, "memoria.png"), optimize=True)


def limites():
    accent = (194, 65, 12)
    img, d = page_base(accent)
    d.text((84, 132), "Límites que cuidan", font=font(DISPLAY, 40, 600), fill=WHITE)
    d.text((84, 184), "Herramientas para una crianza firme y amorosa", font=font(BODY, 18), fill=(240, 245, 245))

    d.text((56, 278), "El mapa de un límite", font=font(DISPLAY, 25, 600), fill=INK)
    d.text((56, 314), "Completá una situación concreta. Las tres columnas se leen juntas.", font=font(BODY, 14), fill=MUTED)

    x0, y0 = 56, 360
    col_w = (W - 112 - 24) // 3
    for i, title in enumerate(["Antes", "Durante", "Después"]):
        x = x0 + i * (col_w + 12)
        d.rounded_rectangle([x, y0, x + col_w, y0 + 280], radius=14, outline=LINE, width=1)
        d.text((x + 16, y0 + 16), title, font=font(DISPLAY, 19, 600), fill=accent)
        writing_lines(d, x + 16, y0 + 66, col_w - 32, 7, 30)
    d.text((x0, y0 + 302), "Antes: anticipá. Durante: sostené con calma. Después: repará y volvé a conectar.", font=font(BODY, 12), fill=MUTED)

    d.rounded_rectangle([56, 720, W - 56, 900], radius=16, fill=SOFT)
    d.text((80, 742), "Plan de reparación", font=font(DISPLAY, 20, 600), fill=INK)
    d.text((80, 778), "¿Qué pasó? ¿Qué necesitaba? ¿Qué hacemos la próxima vez?", font=font(BODY, 12), fill=MUTED)
    writing_lines(d, 80, 814, W - 160, 2, 32)
    footer(d, 3, accent)
    img.save(os.path.join(OUT, "limites.png"), optimize=True)


def aula():
    accent = (47, 125, 92)
    img, d = page_base(accent)
    d.text((84, 132), "Aula con apoyos", font=font(DISPLAY, 40, 600), fill=WHITE)
    d.text((84, 184), "Adaptaciones simples para estudiantes neurodivergentes", font=font(BODY, 18), fill=(240, 245, 245))

    d.text((56, 278), "Checklist de adaptaciones", font=font(DISPLAY, 25, 600), fill=INK)
    d.text((56, 314), "Marcá lo que ya está disponible y elegí una prioridad para esta semana.", font=font(BODY, 14), fill=MUTED)

    items = [
        "Consignas escritas y en pasos cortos.",
        "Tiempo extra o pausas acordadas.",
        "Lugar con menos estímulos visuales.",
        "Material concreto y ejemplos.",
        "Avance visible: qué sigue y qué terminó.",
        "Una persona de referencia para pedir ayuda.",
    ]
    x0, y0 = 56, 360
    for i, item in enumerate(items):
        y = y0 + i * 48
        checkbox(d, x0, y + 3, 18, accent)
        d.text((x0 + 34, y), item, font=font(BODY, 15), fill=INK)
        if i < len(items) - 1:
            d.line([x0, y + 34, W - 56, y + 34], fill=(238, 238, 240), width=1)

    d.rounded_rectangle([56, 676, W - 56, 900], radius=16, fill=SOFT)
    d.text((80, 698), "Plan de apoyo en 1 página", font=font(DISPLAY, 20, 600), fill=INK)
    for i, label in enumerate(["Qué necesita", "Qué ajustamos", "Cómo sabemos que funcionó"]):
        d.text((80, 738 + i * 48), label, font=font(BODY, 12, 600), fill=accent)
        d.line([240, 744 + i * 48, W - 80, 744 + i * 48], fill=LINE, width=1)
    footer(d, 4, accent)
    img.save(os.path.join(OUT, "aula.png"), optimize=True)


rutinas()
memoria()
limites()
aula()
print("saved", os.listdir(OUT))
