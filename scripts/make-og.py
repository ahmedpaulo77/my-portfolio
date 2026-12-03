"""Build the social share card (public/og.png) from real project covers."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SITES = ROOT / "public" / "images" / "sites"

BG = (11, 12, 14)
INK = (243, 242, 239)
MUTED = (127, 133, 143)
ACCENT = (46, 91, 255)
BOLD = "C:/Windows/Fonts/segoeuib.ttf"
REG = "C:/Windows/Fonts/segoeui.ttf"

W, H = 1200, 630

# Left-hand text column, right-hand wall of real project covers.
COVERS = [
    "hr-portal-cover.webp",
    "aamalypro-cover.webp",
    "bookflow-cover.webp",
    "elite-cover.webp",
    "dr-allam-cloth-cover.webp",
]

canvas = Image.new("RGB", (W, H), BG)

# ---- project wall ----------------------------------------------------------
tile_w, tile_h, gap = 220, 147, 10
x0, y0 = 540, 84
cols, rows = 3, 3
files = [
    "hr-portal-cover.webp",
    "aamalypro-cover.webp",
    "bookflow-cover.webp",
    "rwcon-cover.webp",
    "shiny-dental-cover.webp",
    "elite-cover.webp",
    "global-auto-parts-cover.webp",
    "al-nokhba-law-cover.webp",
    "elkwayra-cover.webp",
]

wall = Image.new("RGBA", (W, H), (0, 0, 0, 0))
for i, name in enumerate(files[: cols * rows]):
    path = SITES / name
    if not path.exists():
        continue
    img = Image.open(path).convert("RGB")
    ratio = max(tile_w / img.width, tile_h / img.height)
    img = img.resize((round(img.width * ratio), round(img.height * ratio)), Image.LANCZOS)
    left = (img.width - tile_w) // 2
    top = (img.height - tile_h) // 2
    img = img.crop((left, top, left + tile_w, top + tile_h))
    col, row = i % cols, i // cols
    x = x0 + col * (tile_w + gap)
    y = y0 + row * (tile_h + gap)
    wall.paste(img, (x, y))

# Fade the wall into the background on its left side.
fade = Image.new("L", (W, 1), 0)
fd = ImageDraw.Draw(fade)
for x in range(W):
    if x <= 400:
        a = 0
    elif x >= 820:
        a = 255
    else:
        a = int(255 * (x - 400) / 420)
    fd.point((x, 0), fill=a)
fade = fade.resize((W, H))
wall.putalpha(Image.composite(wall.getchannel("A"), Image.new("L", (W, H), 0), fade))

canvas = Image.alpha_composite(canvas.convert("RGBA"), wall)

# ---- text ------------------------------------------------------------------
draw = ImageDraw.Draw(canvas)


def fit(text: str, font_path: str, size: int, max_w: int) -> ImageFont.FreeTypeFont:
    while size > 12:
        font = ImageFont.truetype(font_path, size)
        if draw.textbbox((0, 0), text, font=font)[2] <= max_w:
            return font
        size -= 1
    return ImageFont.truetype(font_path, size)


def tracked(x: int, y: int, text: str, font, fill, spacing: int = 3) -> int:
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill)
        x += draw.textlength(ch, font=font) + spacing
    return x


draw.rectangle((64, 150, 108, 153), fill=ACCENT)

label = ImageFont.truetype(REG, 14)
end = tracked(64, 176, "PORTFOLIO", label, MUTED, spacing=4)
tracked(end + 8, 176, "/ 2026", label, (90, 95, 104), spacing=3)

name_font = fit("Abdelmaqsoud", BOLD, 66, 430)
draw.text((62, 206), "Ahmed", font=name_font, fill=INK)
draw.text((62, 206 + name_font.size + 4), "Abdelmaqsoud", font=name_font, fill=INK)
name_bottom = 206 + (name_font.size + 4) * 2

role = fit("Front-end developer — React.js & Firebase", REG, 22, 440)
draw.text((64, name_bottom + 26), "Front-end developer", font=role, fill=(201, 204, 209))
draw.text(
    (64, name_bottom + 26 + role.size + 6),
    "React.js + Firebase",
    font=role,
    fill=(201, 204, 209),
)

foot = ImageFont.truetype(REG, 15)
draw.text((64, 520), "17 live projects — SaaS, clinics, commerce, restaurants", font=foot, fill=MUTED)
draw.text((64, 546), "ahmedpaulo77.github.io/my-portfolio", font=foot, fill=(150, 155, 164))

canvas.convert("RGB").save(ROOT / "public" / "og.png", optimize=True)
print("written", ROOT / "public" / "og.png", (ROOT / "public" / "og.png").stat().st_size)
