"""Share images (1200x630 JPG) for each product, from its main photo.
Run after adding a product, from web/: python3 scripts/make-og-images.py  (needs Pillow and npx)."""
import json, pathlib, subprocess
from PIL import Image

root = pathlib.Path(__file__).resolve().parent.parent
products = json.loads(subprocess.run(
    ['npx', '-y', 'tsx', '-e', "import { products } from './src/content/products'; console.log(JSON.stringify(products))"],
    cwd=root, capture_output=True, text=True, check=True).stdout)
out = root / 'public/og'
out.mkdir(exist_ok=True)
for p in products:
    im = Image.open(root / 'public/images' / p['images'][0]).convert('RGBA')
    bg = im.getpixel((5, 5))
    bg = bg[:3] if bg[3] > 200 else (232, 231, 223)
    canvas = Image.new('RGB', (1200, 630), bg)
    scale = min(1200 / im.width, 630 / im.height)
    im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    canvas.paste(im, ((1200 - im.width) // 2, (630 - im.height) // 2), im)
    canvas.save(out / f"{p['slug']}.jpg", quality=85, progressive=True)
    print(p['slug'])
