"""Rasterise the existing vector brand with its actual font; no generated imagery."""
from pathlib import Path
import math, struct, zlib, json
from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).resolve().parent.parent
def ttf_from_woff(source, target):
    data = source.read_bytes()
    _, flavor, _, count, _, total, *_ = struct.unpack('>4sIIHHIHHIIIII', data[:44])
    power = 2 ** int(math.log2(count))
    result = bytearray(struct.pack('>IHHHH', flavor, count, power * 16, int(math.log2(power)), count * 16 - power * 16))
    body = bytearray(); offset = 12 + count * 16
    for i in range(count):
        tag, start, compressed, original, checksum = struct.unpack('>4sIIII', data[44+i*20:64+i*20])
        block = data[start:start+compressed]
        if compressed < original: block = zlib.decompress(block)
        result.extend(struct.pack('>4sIII', tag, checksum, offset+len(body), original))
        body.extend(block); body.extend(b'\0' * (-len(body) % 4))
    target.write_bytes(result + body)

cache = root / 'node_modules/.cache'; cache.mkdir(exist_ok=True)
fonts = root / 'node_modules/@fontsource/plus-jakarta-sans/files'
for style in ['800-italic', '500-normal']:
    ttf_from_woff(fonts / f'plus-jakarta-sans-latin-{style}.woff', cache / f'{style}.ttf')
brand = json.loads((root/'reports/brand.json').read_text(encoding='utf-8'))
scale = 2
im = Image.new('RGB', (1200*scale,630*scale),(5,7,13)); d=ImageDraw.Draw(im)
for k in range(17):
    points=[]
    for i in range(145):
        t=i/144*math.tau; r=(34+k*29)*(1+.09*math.sin(3*t+.6+k*.35)+.05*math.sin(5*t+1.9-k*.28)+.025*math.sin(7*t+2.7+k*.17))
        points.append(((985+k*3+r*math.cos(t))*scale,(345-k*2+r*math.sin(t))*scale))
    d.line(points, fill=(28,43,75), width=2)
word=ImageFont.truetype(str(cache/'800-italic.ttf'),136*scale)
tag=ImageFont.truetype(str(cache/'500-normal.ttf'),38*scale)
x=80*scale; baseline=350*scale
for i,char in enumerate(brand['name']):
    if char=='.':
        size=136*.32*scale; cx=x+size/2; cy=baseline-136*.12*scale-size/2
        # Two halves of the exact needle, rotated north-east.
        def rotate(u,v): return (cx+(u-v)/math.sqrt(2),cy+(u+v)/math.sqrt(2))
        d.polygon([rotate(0,-size/2),rotate(size*.23,0),rotate(-size*.23,0)],fill=(127,156,255))
        d.polygon([rotate(-size*.23,0),rotate(size*.23,0),rotate(0,size/2)],fill=(54,67,110))
        x+=size+136*.06*scale
    else:
        d.text((x,baseline-i*.03*136*scale),char,font=word,fill=(238,241,248),anchor='ls')
        x+=d.textlength(char,font=word)-136*.03*scale
d.text((84*scale,411*scale),brand['tagline'],font=tag,fill=(154,163,184),anchor='ls')
im.resize((1200,630),Image.Resampling.LANCZOS).save(root/'public/og-image.png',optimize=True)
print('Wrote public/og-image.png (1200 × 630)')
