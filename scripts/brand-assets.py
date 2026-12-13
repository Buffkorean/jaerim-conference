#!/usr/bin/env python3
"""
Brand assets for the JAERIM site — generated from the existing logo and poster.

    python3 scripts/brand-assets.py

Writes, all from the files already in public/images/:

    public/icon.png            512 × 512   favicon (crisp square, ink ground)
    public/apple-icon.png      180 × 180   apple-touch-icon
    public/favicon.ico         16 / 32 / 48 px multi-size icon
    public/images/og-jaerim-2027.jpg   1200 × 630  link-share preview

The favicon uses the *reverse* logo (`jaerim-logo-ink.png`: paper body, orange
flame) on the site's ink ground, because the dark-on-paper artwork loses its
white cloud and book at 16 px. The wordmark is cropped away — at tab size it
would be a grey smear — leaving the emblem: flame, cloud, rays and the open book.

The share image keeps the portrait poster (896 × 1200) whole: 1200 × 630 is what
KakaoTalk, Slack and iMessage expect, so the poster is centred on a darkened,
blurred copy of itself instead of being cropped.
"""
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

INK = (10, 11, 12)
PAPER = (242, 238, 230)
ROOT = __file__.rsplit('/scripts/', 1)[0]


def emblem(path: str) -> Image.Image:
    """The logo artwork without the JAERIM wordmark (which starts at y=299)."""
    im = Image.open(f'{ROOT}/public/images/{path}').convert('RGBA').crop((0, 0, 600, 299))
    return im.crop(im.split()[3].getbbox())


def icon_master(size: int = 1024) -> Image.Image:
    mark = emblem('jaerim-logo-ink.png')
    canvas = Image.new('RGBA', (size, size), INK + (255,))
    target_w = int(size * 0.94)
    h = round(mark.height * target_w / mark.width)
    mark = mark.resize((target_w, h), Image.LANCZOS)
    # One hair of weight, so the outline and rays survive a 16 px tab.
    mark.putalpha(mark.split()[3].filter(ImageFilter.MaxFilter(3)))
    # a touch above optical centre: the flame reads lighter than the book below it
    canvas.alpha_composite(mark, ((size - target_w) // 2, (size - h) // 2 - round(size * 0.01)))
    return canvas


def main() -> None:
    master = icon_master(1024)

    master.resize((512, 512), Image.LANCZOS).convert('RGB').save(f'{ROOT}/public/icon.png', optimize=True)
    master.resize((180, 180), Image.LANCZOS).convert('RGB').save(f'{ROOT}/public/apple-icon.png', optimize=True)

    # .ico: render each size down from the master, then let PIL pack the set
    frames = [master.resize((s, s), Image.LANCZOS).convert('RGBA') for s in (16, 32, 48)]
    frames[2].save(f'{ROOT}/public/favicon.ico', format='ICO', sizes=[(16, 16), (32, 32), (48, 48)], append_images=frames[:2])

    # ---------------------------------------------------------------- share card
    poster = Image.open(f'{ROOT}/public/images/jaerim-2027-poster.jpg').convert('RGB')
    W, H = 1200, 630

    scale = max(W / poster.width, H / poster.height)
    bg = poster.resize((round(poster.width * scale), round(poster.height * scale)), Image.LANCZOS)
    bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
    bg = bg.filter(ImageFilter.GaussianBlur(22))
    bg = ImageEnhance.Brightness(bg).enhance(0.5)
    bg = Image.blend(bg, Image.new('RGB', (W, H), INK), 0.5)

    ph = 566
    pw = round(poster.width * ph / poster.height)
    px, py = (W - pw) // 2, (H - ph) // 2
    bg.paste(poster.resize((pw, ph), Image.LANCZOS), (px, py))

    draw = ImageDraw.Draw(bg)
    draw.rectangle([px - 1, py - 1, px + pw, py + ph], outline=(242, 238, 230))
    draw.line([(0, py), (px - 44, py)], fill=(201, 162, 75), width=2)
    draw.line([(px + pw + 44, py), (W, py)], fill=(201, 162, 75), width=2)
    draw.line([(0, py + ph), (px - 44, py + ph)], fill=(201, 162, 75), width=2)
    draw.line([(px + pw + 44, py + ph), (W, py + ph)], fill=(201, 162, 75), width=2)

    bg.save(f'{ROOT}/public/images/og-jaerim-2027.jpg', quality=88, optimize=True, progressive=True)


if __name__ == '__main__':
    main()
