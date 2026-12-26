#!/usr/bin/env python3
"""Daily Color 穿搭圖產生器：穿搭插畫（可另附原始照片）→ 色票穿搭圖 + looks.js 資料。

三個指令（詳細流程見同資料夾 README.md）：
  grid    <image> [-o out.jpg]   產生加上 0~1 座標格線的預覽圖，用來標出每件衣服的取色範圍
  colors  <spec.json>            量出每件衣服的顏色，列出色庫裡最接近的色名
  build   <spec.json> [--apply]  產生 640x1245 色票穿搭圖；--apply 會把圖放進 images/ 並寫入 data/looks.js

座標一律用 0~1 的比例 [x0, y0, x1, y1]，跟圖片實際像素大小無關。
需要：pip install pillow numpy opencv-python-headless
"""
import argparse, colorsys, json, re, sys
from pathlib import Path

import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]          # 網站根目錄（含 index.html）
LOOKS_JS = ROOT / 'data' / 'looks.js'
INDEX_HTML = ROOT / 'index.html'
W, H = 640, 1245                                     # 與現有穿搭圖同尺寸
COLOR_MATCH_MAX = 60                                 # 與 index.html 相同
HUE_MATCH_MAX = 30
REUSE_MAX = 28                                       # 量到的色與色庫既有色差在此以內 → 建議沿用既有色名

# ---------------------------------------------------------------- 色彩工具
def hex_to_rgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))

def rgb_to_hex(rgb):
    return '#' + ''.join(f'{int(round(max(0, min(255, c)))):02X}' for c in rgb)

def hex_dist(a, b):
    ra, rb = hex_to_rgb(a), hex_to_rgb(b)
    return sum((x - y) ** 2 for x, y in zip(ra, rb)) ** 0.5

def hue_sat(hexc):
    r, g, b = (c / 255 for c in hex_to_rgb(hexc))
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    return h * 360, s

DELTA_E_MATCH = 18                                   # 與 index.html 相同

def hex_to_lab_exact(hexc):
    """與 index.html 的 hexToLab 同公式（sRGB → CIE Lab, D65）。"""
    def lin(v):
        v /= 255; return ((v + 0.055) / 1.055) ** 2.4 if v > 0.04045 else v / 12.92
    r, g, b = (lin(c) for c in hex_to_rgb(hexc))
    f = lambda t: t ** (1 / 3) if t > 0.008856 else 7.787 * t + 16 / 116
    x = f((r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047)
    y = f(r * 0.2126 + g * 0.7152 + b * 0.0722)
    z = f((r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883)
    return 116 * y - 16, 500 * (x - y), 200 * (y - z)

def visual_dist(pal_hex, target_hex):
    """與 index.html 的 visualColorDistance 相同：ΔE 換算到 COLOR_MATCH_MAX 尺度（ΔE 18 → 60）。"""
    a, b = hex_to_lab_exact(pal_hex), hex_to_lab_exact(target_hex)
    de = sum((x - y) ** 2 for x, y in zip(a, b)) ** 0.5
    scaled = de * COLOR_MATCH_MAX / DELTA_E_MATCH
    if scaled > COLOR_MATCH_MAX: return scaled
    ca, cb = (a[1] ** 2 + a[2] ** 2) ** 0.5, (b[1] ** 2 + b[2] ** 2) ** 0.5
    if min(ca, cb) < 7 and max(ca, cb) > 10: return float('inf')        # 近乎灰白黑 vs 明顯有色
    if ca > 10 and cb > 10:
        import math
        dh = abs(math.degrees(math.atan2(a[2], a[1])) - math.degrees(math.atan2(b[2], b[1]))) % 360
        if min(dh, 360 - dh) > 40: return float('inf')                  # 色相差太多
    return scaled

def to_lab(rgb_arr):
    a = np.asarray(rgb_arr, dtype=np.uint8).reshape(-1, 1, 3)
    return cv2.cvtColor(a, cv2.COLOR_RGB2LAB).reshape(-1, 3).astype(np.float32)

def perc_dist(hex_a, hex_b):
    """視覺色差（Lab，色相加權），用來挑「看起來最像」的既有色名。"""
    a, b = to_lab([hex_to_rgb(hex_a), hex_to_rgb(hex_b)])
    d = a - b
    return float(np.sqrt((d[0] * 0.7) ** 2 + (1.6 * d[1]) ** 2 + (1.6 * d[2]) ** 2))

def from_lab(lab_arr):
    a = np.clip(np.asarray(lab_arr, dtype=np.float32), 0, 255).astype(np.uint8).reshape(-1, 1, 3)
    return cv2.cvtColor(a, cv2.COLOR_LAB2RGB).reshape(-1, 3)

# ---------------------------------------------------------------- 網站資料
def parse_brand():
    txt = LOOKS_JS.read_text(encoding='utf-8')
    out = {}
    pat = re.compile(r"^\s*(\w+):\s*\{\s*en:(['\"])(.*?)\2,\s*zh:'(.*?)',\s*hex:'(#[0-9A-Fa-f]{6})',\s*near:'(c\d+)'", re.M)
    for m in pat.finditer(txt):
        out[m.group(1)] = dict(en=m.group(3), zh=m.group(4), hex=m.group(5).upper(), near=m.group(6))
    return out

def parse_master():
    txt = INDEX_HTML.read_text(encoding='utf-8')
    pat = re.compile(r'"id":"(c\d+)","name":"(.*?)","pantone":"(.*?)","hex":"(#[0-9A-Fa-f]{6})","element":"(.)"')
    return [dict(id=m.group(1), name=m.group(2), hex=m.group(4).upper(), element=m.group(5)) for m in pat.finditer(txt)]

def existing_look_ids():
    return re.findall(r"\{\s*id:'([^']+)'", LOOKS_JS.read_text(encoding='utf-8'))

# ---------------------------------------------------------------- 讀檔
def read_bgr(path):
    data = np.fromfile(str(path), dtype=np.uint8)
    img = cv2.imdecode(data, cv2.IMREAD_COLOR)
    if img is None: sys.exit(f'無法讀取圖片：{path}')
    return img

def write_jpg(path, rgb):
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(rgb).save(path, quality=88, optimize=True)

def box_px(box, w, h):
    x0, y0, x1, y1 = box
    return max(0, int(x0 * w)), max(0, int(y0 * h)), min(w, int(x1 * w)), min(h, int(y1 * h))

def load_spec(p):
    p = Path(p)
    spec = json.loads(p.read_text(encoding='utf-8'))
    base = p.parent
    for k in ('photo', 'illustration'):
        if spec.get(k):
            q = Path(spec[k]); spec[k] = str(q if q.is_absolute() else base / q)
    spec['_dir'] = str(base)
    return spec

def white_balance(rgb, spec):
    """neutral_box：照片裡本來應該是白或灰的地方（白牆、白T恤），用它校正色偏。沒給就不校正。"""
    nb = spec.get('neutral_box')
    if not nb: return rgb
    h, w = rgb.shape[:2]
    x0, y0, x1, y1 = box_px(nb, w, h)
    ref = rgb[y0:y1, x0:x1].reshape(-1, 3).astype(np.float32)
    mean = ref.mean(0)
    gains = np.clip(mean.mean() / np.maximum(mean, 1), 0.8, 1.25)
    return np.clip(rgb.astype(np.float32) * gains, 0, 255).astype(np.uint8)

# ---------------------------------------------------------------- 取色
def region_color(rgb, box, exposure=1.0):
    """在框內取「代表色」：先分 3 群取最大群（排除框到的手臂、字樣、背景），再取中間偏亮的中位數。"""
    h, w = rgb.shape[:2]
    x0, y0, x1, y1 = box_px(box, w, h)
    reg = rgb[y0:y1, x0:x1].reshape(-1, 3)
    if len(reg) < 20: sys.exit(f'取色框太小：{box}')
    lab = to_lab(reg)
    k = 3 if len(reg) > 300 else 1
    if k > 1:
        _, labels, _ = cv2.kmeans(lab, k, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 30, 0.5), 3, cv2.KMEANS_PP_CENTERS)
        labels = labels.ravel(); big = np.bincount(labels).argmax()
        lab = lab[labels == big]
    L = lab[:, 0]
    lo, hi = np.percentile(L, [55, 95])                # 避開陰影與反光，取受光面
    sel = lab[(L >= lo) & (L <= hi)]
    med = np.median(sel if len(sel) else lab, axis=0)
    rgb_med = from_lab([med])[0].astype(np.float32) * exposure
    frac = (x1 - x0) * (y1 - y0) / float(w * h)
    return rgb_to_hex(rgb_med), frac

def sample_source(spec):
    src = spec.get('sample_from') or ('illustration' if spec.get('illustration') else 'photo')
    rgb = cv2.cvtColor(read_bgr(spec[src]), cv2.COLOR_BGR2RGB)
    if src == 'photo': rgb = white_balance(rgb, spec)
    return rgb

def measure(spec):
    rgb = sample_source(spec)
    exp = float(spec.get('exposure', 1.0))
    return [region_color(rgb, g['box'], exp) for g in spec['garments']]

def final_palette(spec, measured, brand, master):
    """每件衣服最後用的顏色：color 可以是色庫鍵名、新色物件，或省略（自動沿用最接近的既有色）。"""
    out = []
    for g, (mhex, frac) in zip(spec['garments'], measured):
        c = g.get('color')
        if isinstance(c, str):
            if c not in brand: sys.exit(f'色庫裡沒有 {c}，請檢查 looks.js 的 BRAND_PALETTE')
            e = dict(key=c, new=False, **brand[c])
        elif isinstance(c, dict):
            hexc = (c.get('hex') or mhex).upper()
            near = c.get('near') or min(master, key=lambda m: hex_dist(m['hex'], hexc))['id']
            e = dict(key=c['key'], new=c['key'] not in brand, en=c['en'], zh=c['zh'], hex=hexc, near=near)
        else:
            key, b = min(brand.items(), key=lambda kv: perc_dist(kv[1]['hex'], mhex))
            e = dict(key=key, new=False, **b)
        e['label'] = g.get('label', '')
        e['measured'] = mhex
        e['weight'] = float(g.get('weight', frac))
        out.append(e)
    # 同一色只列一次（例如上衣與包包同色），權重相加
    merged = {}
    for e in out:
        if e['key'] in merged: merged[e['key']]['weight'] += e['weight']
        else: merged[e['key']] = e
    return list(merged.values())

# ---------------------------------------------------------------- 插畫
def prepare_illustration(spec):
    rgb = cv2.cvtColor(read_bgr(spec['illustration']), cv2.COLOR_BGR2RGB)
    h, w = rgb.shape[:2]
    for eb in spec.get('illustration_erase', []):      # 塗白：例如插畫上原有的色票、浮水印
        x0, y0, x1, y1 = box_px(eb, w, h)
        rgb[y0:y1, x0:x1] = 255
    if spec.get('illustration_crop'):                  # 例如插畫原本已有色票，裁掉那一塊
        x0, y0, x1, y1 = box_px(spec['illustration_crop'], w, h)
        rgb = rgb[y0:y1, x0:x1]
    nonwhite = np.where(rgb.min(axis=2) < 240)
    if len(nonwhite[0]):
        y0, y1, x0, x1 = nonwhite[0].min(), nonwhite[0].max(), nonwhite[1].min(), nonwhite[1].max()
        rgb = rgb[max(0, y0 - 6):y1 + 6, max(0, x0 - 6):x1 + 6]
    return rgb

# ---------------------------------------------------------------- 排版：人物 + 右上色票
def font(paths, size):
    for p in paths:
        try: return ImageFont.truetype(p, size)
        except OSError: continue
    return ImageFont.load_default()

EN_FONTS = ['C:/Windows/Fonts/georgia.ttf', 'C:/Windows/Fonts/times.ttf',
            '/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf', '/System/Library/Fonts/Supplemental/Georgia.ttf']
ZH_FONTS = ['C:/Windows/Fonts/msjh.ttc', 'C:/Windows/Fonts/mingliu.ttc',
            '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc', '/System/Library/Fonts/PingFang.ttc']

def strip_heights(palette):
    """色票條每一格的高度（px），依面積比例、最小 28px。網站用它換算 areas。"""
    gap = 3
    n = len(palette)
    total = {1: 150, 2: 230, 3: 290}.get(n, min(400, 330 + (n - 4) * 45))
    weights = np.array([max(e['weight'], 1e-3) for e in palette], np.float64)
    hs = np.maximum(weights / weights.sum() * (total - gap * (n - 1)), 28)
    return hs / hs.sum() * (total - gap * (n - 1))

def strip_shares(palette):
    hs = strip_heights(palette)
    return [round(float(h / hs.sum()), 3) for h in hs]

def compose(figure_rgb, palette):
    canvas = Image.new('RGB', (W, H), 'white')
    fh, fw = figure_rgb.shape[:2]
    box_w, box_h = 520, H - 20
    src = Image.fromarray(figure_rgb)

    d = ImageDraw.Draw(canvas)
    f_en, f_zh = font(EN_FONTS, 17), font(ZH_FONTS, 11)
    gap, strip_w, pad = 3, 73, 17
    hs = strip_heights(palette)
    block_h = int(round(hs.sum() + gap * (len(palette) - 1)))
    label_w = max(max(f_en.getlength(e['en']), f_zh.getlength(e['zh'])) for e in palette)
    block_w = int(strip_w + 9 + label_w)
    BOTTOM_MARGIN = 40   # 放在下方時留白，最後一格的色名才不會超出畫面

    # 色票放在四個角落之一：人物（去背後的非白色像素，外擴一點）跟色票區塊重疊最少的位置；
    # 每個角落都會把人物往另一側推，找重疊最少的水平位置；重疊一樣時選人物最能保持置中的角落，
    # 也就是畫面本來就空著的那一角。再一樣才依右上、左上、右下、左下。
    def place(fig, fy):
        mask = (np.asarray(fig.convert('L')) < 238).astype(np.uint8)
        mask = cv2.dilate(mask, np.ones((25, 25), np.uint8))
        best = None
        for rank, (side, vert) in enumerate([('right', 'top'), ('left', 'top'), ('right', 'bottom'), ('left', 'bottom')]):
            bx0 = W - pad - block_w if side == 'right' else pad
            by0 = 0 if vert == 'top' else H - block_h - BOTTOM_MARGIN
            for fx in range(0, max(1, W - fig.width + 1), 8):
                cx0, cx1 = max(bx0 - fx, 0), min(bx0 + block_w - fx, fig.width)
                cy0, cy1 = max(by0 - fy, 0), min(by0 + block_h - fy, fig.height)
                ov = int(mask[cy0:cy1, cx0:cx1].sum()) if cx1 > cx0 and cy1 > cy0 else 0
                centered = abs(fx + fig.width / 2 - W / 2)
                key = (ov, round(centered / 16), rank)
                if best is None or key < best[0]:
                    best = (key, side, vert, fx)
        return best

    # 人物盡量放大：手臂張開、身形較寬的插畫，若色票放在角落仍不會壓到人物，就放大到幾乎滿版寬；
    # 否則逐步縮小，最小縮到預留色票欄的寬度（box_w）。
    s_base = min(box_w / fw, box_h / fh)
    s_max = min((W - 8) / fw, box_h / fh)
    chosen = None
    for i in range(13):
        s = s_max - (s_max - s_base) * i / 12
        fig = src.resize((max(1, int(fw * s)), max(1, int(fh * s))), Image.LANCZOS)
        fy = int((H - fig.height) / 2)
        best = place(fig, fy)
        if chosen is None or best[0][0] == 0:
            chosen = (fig, fy, best)
            if best[0][0] == 0: break
    if chosen[2][0][0] > 0:   # 每種大小都會重疊時，用原本的大小
        fig = src.resize((max(1, int(fw * s_base)), max(1, int(fh * s_base))), Image.LANCZOS)
        fy = int((H - fig.height) / 2)
        chosen = (fig, fy, place(fig, fy))
    fig, fy, best = chosen
    _, side, vert, fx = best
    canvas.paste(fig, (fx, fy))

    if side == 'right':
        sx0, sx1 = W - pad - strip_w, W - pad
        lx, anchor_en = sx0 - 9, 'ra'
    else:
        sx0, sx1 = pad, pad + strip_w
        lx, anchor_en = sx1 + 9, 'la'
    y = 0.0 if vert == 'top' else float(H - block_h - BOTTOM_MARGIN)
    last_label_bottom = -99
    for e, sh in zip(palette, hs):
        top, bot = int(round(y)), int(round(y + sh))
        d.rectangle([sx0, top, sx1, bot], fill=e['hex'])
        ly = max(top + 14, last_label_bottom + 3)
        d.text((lx, ly), e['en'], font=f_en, fill='#222222', anchor=anchor_en)
        en_h = f_en.getbbox(e['en'])[3]
        d.text((lx, ly + en_h + 3), e['zh'], font=f_zh, fill='#6E6E6E', anchor=anchor_en)
        last_label_bottom = ly + en_h + 3 + f_zh.getbbox(e['zh'])[3]
        y += sh + gap
    print(f'色票位置：{"右" if side == "right" else "左"}{"上" if vert == "top" else "下"}')
    return np.array(canvas)

# ---------------------------------------------------------------- looks.js
def js_str(s):
    return "'" + s.replace('\\', '\\\\').replace("'", "\\'") + "'"

def snippets(spec, palette):
    new_lines = [f"  {e['key']}: {{ en:{js_str(e['en'])}, zh:{js_str(e['zh'])}, hex:{js_str(e['hex'])}, near:{js_str(e['near'])} }},"
                 for e in palette if e['new']]
    colors = ','.join(js_str(e['key']) for e in palette)
    warmth = ','.join(js_str(x) for x in spec.get('warmth', ['mild']))
    areas = ','.join(f'{v:g}' for v in strip_shares(palette))
    card = (f"  {{ id:{js_str(spec['id'])}, img:{js_str('images/' + spec['id'] + '.jpg')}, title:{js_str(spec.get('title', ''))}, "
            f"desc:{js_str(spec.get('desc', ''))}, colors:[{colors}], areas:[{areas}], warmth:[{warmth}] }},")
    return new_lines, card

def apply_to_looks(spec, palette):
    txt = LOOKS_JS.read_text(encoding='utf-8')
    if spec['id'] in existing_look_ids(): sys.exit(f"looks.js 已經有 {spec['id']}，請換一個 id")
    new_lines, card = snippets(spec, palette)
    if new_lines:
        start = txt.index('const BRAND_PALETTE')
        end = txt.index('\n};', start)
        txt = txt[:end] + '\n' + '\n'.join(new_lines) + txt[end:]
    start = txt.index('const LOOK_CARDS')
    end = txt.index('\n];', start)
    txt = txt[:end] + '\n' + card + txt[end:]
    LOOKS_JS.write_text(txt, encoding='utf-8', newline='\n')
    bump_looks_version()

def bump_looks_version():
    """index.html 以 data/looks.js?v=... 載入穿搭資料；每次新增穿搭就換版本號，
    讓已經開過網站、瀏覽器裡還留著舊檔的人也一定會抓到新的 looks.js。"""
    import time
    html = INDEX_HTML.read_text(encoding='utf-8')
    new = re.sub(r'src="data/looks\.js(\?v=[^"]*)?"', f'src="data/looks.js?v={time.strftime("%Y%m%d%H%M%S")}"', html, count=1)
    if new != html:
        INDEX_HTML.write_text(new, encoding='utf-8', newline='\n')

# ---------------------------------------------------------------- 報告
def report(palette, master):
    print('\n色票（由上到下）：')
    for e in palette:
        tag = '新色' if e['new'] else '沿用'
        print(f"  {e['label'] or '-':<6} 量到 {e['measured']}  →  {tag} {e['key']} {e['en']} / {e['zh']} {e['hex']}  (色差 {hex_dist(e['measured'], e['hex']):.0f}, near {e['near']})")
    shares = strip_shares(palette)
    major = [e for e, s in zip(palette, shares) if s >= 0.15 or s == max(shares)]   # 跟網站一樣只看大面積色
    print('大面積色（拿來配色）：' + '、'.join(e['zh'] for e in major) + '；其餘視為小面積點綴，不參與配色')
    hits = sorted({m['name'] for m in master for e in major if visual_dist(e['hex'], m['hex']) <= COLOR_MATCH_MAX})
    print(f"\n當命定色是以下 {len(hits)} 種之一時，這套穿搭會列入首頁候選（每天最多顯示 5 張，色差小的優先）：" + ('、'.join(hits) if hits else '（沒有，只會在完全沒有其他穿搭符合時才出現）'))

# ---------------------------------------------------------------- 指令
def cmd_grid(a):
    rgb = cv2.cvtColor(read_bgr(a.image), cv2.COLOR_BGR2RGB)
    h, w = rgb.shape[:2]
    s = min(1.0, 1100 / h); im = Image.fromarray(rgb).resize((int(w * s), int(h * s)))
    d = ImageDraw.Draw(im); f = font(EN_FONTS, 14)
    for i in range(1, 20):
        v = i / 20; strong = i % 2 == 0
        col = (255, 0, 80) if strong else (0, 170, 255)
        X, Y = int(v * im.width), int(v * im.height)
        d.line([(X, 0), (X, im.height)], fill=col, width=1)
        d.line([(0, Y), (im.width, Y)], fill=col, width=1)
        if strong:
            d.text((X + 2, 2), f'{v:.1f}', font=f, fill=col)
            d.text((2, Y + 1), f'{v:.1f}', font=f, fill=col)
    out = a.out or str(Path(a.image).with_name(Path(a.image).stem + '_grid.jpg'))
    im.save(out, quality=90); print(out)

def cmd_colors(a):
    spec = load_spec(a.spec); brand = parse_brand(); master = parse_master()
    for g, (mhex, frac) in zip(spec['garments'], measure(spec)):
        ranked = sorted(brand.items(), key=lambda kv: perc_dist(kv[1]['hex'], mhex))[:3]
        best = ranked[0]
        hint = f"建議沿用 {best[0]}" if perc_dist(best[1]['hex'], mhex) <= REUSE_MAX else '色庫沒有夠接近的色，建議新增一色'
        near = min(master, key=lambda m: hex_dist(m['hex'], mhex))
        print(f"{g.get('label', '-')}: 量到 {mhex}  面積 {frac:.3f}  最接近網站色 {near['id']} {near['name']}({near['element']})  → {hint}")
        for k, b in ranked:
            print(f"     {k:<15} {b['en']} / {b['zh']} {b['hex']}  視覺色差 {perc_dist(b['hex'], mhex):.0f}（RGB {hex_dist(b['hex'], mhex):.0f}）")

def cmd_build(a):
    spec = load_spec(a.spec); brand = parse_brand(); master = parse_master()
    if not re.fullmatch(r'[A-Za-z0-9_-]+', spec['id']): sys.exit('id 只能用英文、數字、底線或連字號')
    palette = final_palette(spec, measure(spec), brand, master)
    if not spec.get('illustration'): sys.exit('spec 缺少 illustration：請先準備插畫（自己畫、請繪師，或用 AI 繪圖工具依 README 的提示詞產生）')
    figure = prepare_illustration(spec)
    card = compose(figure, palette)
    out = a.out or str(Path(spec['_dir']) / f"{spec['id']}.jpg")
    write_jpg(out, card)
    print('已產生：', out)
    report(palette, master)
    new_lines, js_card = snippets(spec, palette)
    print('\nlooks.js 要加的內容：')
    for l in new_lines: print('  [BRAND_PALETTE] ' + l.strip())
    print('  [LOOK_CARDS]    ' + js_card.strip())
    if a.apply:
        dest = ROOT / 'images' / f"{spec['id']}.jpg"
        if dest.exists(): sys.exit(f'{dest} 已存在，沒有覆寫')
        write_jpg(dest, card)
        apply_to_looks(spec, palette)
        print(f'\n已寫入 {dest.relative_to(ROOT)} 與 data/looks.js')

def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest='cmd', required=True)
    g = sub.add_parser('grid'); g.add_argument('image'); g.add_argument('-o', '--out'); g.set_defaults(fn=cmd_grid)
    c = sub.add_parser('colors'); c.add_argument('spec'); c.set_defaults(fn=cmd_colors)
    b = sub.add_parser('build'); b.add_argument('spec'); b.add_argument('-o', '--out'); b.add_argument('--apply', action='store_true'); b.set_defaults(fn=cmd_build)
    a = p.parse_args(); a.fn(a)

if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    main()
