# Demet Öğretmen: 3 PDF'den sayfa/soru görselleri ve demet/data.js üretir.
# Kullanım: python tools/build_demet.py <markaj.pdf> <soru-bankasi.pdf> <kitap.pdf>
import os, sys, re, json, glob
import pymupdf

MK, SB, KT = sys.argv[1:4]
OUT = 'demet'
os.makedirs(OUT, exist_ok=True)
for f in glob.glob(OUT + '/*.jpg'):
    os.remove(f)

def clean(t):
    t = t.replace('\ufeff', ' ').replace('\t', ' ')
    t = re.sub(r'\s*\n\s*', ' ', t)
    t = re.sub(r'(\w)- (\w)', r'\1\2', t)          # satır sonu tirelerini birleştir
    t = re.sub(r'\.{3,}', ' ', t)
    t = re.sub(r'MARKAJ YAYINLARI|ilkokul1\.com|1\. Sınıf BİLSEM Soru Bankası', ' ', t)
    return re.sub(r'\s+', ' ', t).strip()

def page_img(doc, i, name, width=1000):
    p = doc[i]
    z = width / p.rect.width
    p.get_pixmap(matrix=pymupdf.Matrix(z, z)).save(f'{OUT}/{name}.jpg', jpg_quality=74)
    return f'{OUT}/{name}.jpg'

books = []

# ---------- 1. Soru Bankası (cevap anahtarlı, soru soru) ----------
d = pymupdf.open(SB)
key_txt = d[102].get_text()
KEY = {int(m.group(1)): m.group(2).split() for m in re.finditer(r'Test (\d+)\s+((?:[A-F]\s+){11}[A-F])', key_txt)}
assert len(KEY) == 24, len(KEY)
sol = {}  # (test,q) -> açıklama
soltxt = ' '.join(clean(d[i].get_text()) for i in range(103, 129))
for m in re.finditer(r'T(\d+) · (\d+)\. ([A-F]) (.*?)(?=T\d+ · \d+\. [A-F] |Çözümler · |$)', soltxt):
    sol[(int(m.group(1)), int(m.group(2)))] = m.group(4).strip()

sb_learn, sb_play = [], []
for i in range(d.page_count):
    p = d[i]
    raw = p.get_text()
    t = clean(raw)
    if i == 2:
        continue
    km = re.search(r'Konu (\d+) (.+?) Örnek', t[:120])
    if km:
        sb_learn.append({'img': page_img(d, i, f'sb{i+1:03d}'), 'say': f'Konu {km.group(1)}: {km.group(2)}. Örneğe birlikte bakalım.', 'p': i + 1})
        continue
    m = re.match(r'TEST (\d+) ·', t)
    if not m:
        continue
    test = int(m.group(1))
    spans = [s for b in p.get_text('dict')['blocks'] for l in b.get('lines', []) for s in l['spans']]
    W, H = p.rect.width, p.rect.height
    badges = [s for s in spans if s['text'].strip().isdigit() and abs(s['size'] - 10.5) < .3
              and (abs(s['bbox'][0] - 54) < 4 or abs(s['bbox'][0] - 320) < 4) and abs(s['bbox'][1] - 83) < 6 or
              s['text'].strip().isdigit() and abs(s['size'] - 10.5) < .3 and (abs(s['bbox'][0] - 54) < 4 or abs(s['bbox'][0] - 320) < 4) and abs(s['bbox'][1] - 454) < 6]
    for bd in badges:
        q = int(bd['text'])
        col = 0 if bd['bbox'][0] < W / 2 else 1
        top = bd['bbox'][1] < 440
        x0 = 36 if col == 0 else 302
        x1 = x0 + 258
        y0 = bd['bbox'][1] - 12
        y1 = 432 if top else 802
        clip = pymupdf.Rect(x0, y0, x1, y1)
        ins = lambda b: clip.contains(pymupdf.Point((b[0] + b[2]) / 2, (b[1] + b[3]) / 2))
        letters = [s for s in spans if s['text'].strip() in list('ABCDEF') and len(s['text'].strip()) == 1 and ins(s['bbox'])]
        letters.sort(key=lambda s: (round(s['bbox'][1]), s['bbox'][0]))
        if len(letters) < 4:
            print('UYARI seçenek yok', test, q, len(letters)); continue
        grp = lambda v: [x for k, x in enumerate(sorted(v)) if k == 0 or x - sorted(v)[k - 1] > 15]
        xs = grp({round(s['bbox'][0]) for s in letters})
        ys = grp({round(s['bbox'][1]) for s in letters})
        cw = (xs[1] - xs[0]) if len(xs) > 1 else 80
        ch = (ys[1] - ys[0]) if len(ys) > 1 else 70
        opts = {}
        for s in letters:
            lx, ly = s['bbox'][0] - 7, s['bbox'][1] - 6
            r = [lx, ly, cw - 6, ch - 6]
            opts[s['text'].strip()] = [round((r[0] - x0) / (x1 - x0) * 100, 2), round((r[1] - y0) / (y1 - y0) * 100, 2),
                                      round(r[2] / (x1 - x0) * 100, 2), round(r[3] / (y1 - y0) * 100, 2)]
        qtext = ' '.join(s['text'].strip() for s in spans if ins(s['bbox']) and s['size'] > 9.5 and not s['text'].strip().isdigit() and len(s['text'].strip()) > 3)
        z = 3.0
        name = f'sb_t{test:02d}_q{q:02d}'
        p.get_pixmap(matrix=pymupdf.Matrix(z, z), clip=clip).save(f'{OUT}/{name}.jpg', jpg_quality=76)
        sb_play.append({'img': f'{OUT}/{name}.jpg', 'k': KEY[test][q - 1], 'o': opts, 'say': qtext,
                        'lbl': f'Test {test} · Soru {q}', 'sol': sol.get((test, q), ''), 'p': i + 1})
sb_play.sort(key=lambda x: x['img'])
books.append({'id': 'sb', 't': '1. Sınıf BİLSEM Soru Bankası', 'i': '📗', 'learn': sb_learn, 'play': sb_play})
print('SB', len(sb_learn), len(sb_play))

# ---------- cevaplar ----------
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import demet_answers as A
def mk_qs(pg, key):
    W, H = pg.rect.width, pg.rect.height
    nums, lets = [], []
    for b in pg.get_text('dict')['blocks']:
        for l in b.get('lines', []):
            for sp in l['spans']:
                tx = sp['text'].strip()
                m = re.match(r'^(\d+)\.$', tx)
                if m and sp['color'] == 0xec008c:
                    nums.append((int(m.group(1)), sp['bbox']))
                m = re.match(r'^([A-F])\)', tx)
                if m:
                    lets.append((m.group(1), sp['bbox']))
    qs = []
    for n, nb in nums:
        if n not in key:
            continue
        col = [(L, bb) for L, bb in lets if abs(bb[0] - nb[0]) < 60 or (bb[0] > nb[0] and bb[0] - nb[0] < 200)]
        col = [(L, bb) for L, bb in col if bb[1] > nb[1] and not any(m2 != n and nb[1] < b2[1] < bb[1] and abs(b2[0] - nb[0]) < 30 for m2, b2 in nums)]
        opt = {}
        for L, bb in sorted(col, key=lambda c: (round(c[1][1] / 10), c[1][0])):
            if L in opt:  # kitapta aynı harf iki kez basılmış: sıradaki boş harfi ver
                L = next((x for x in 'ABCDEF' if x not in opt), L)
            if L not in opt:
                opt[L] = bb
        xs = sorted({round(bb[0]) for bb in opt.values()}); ys = sorted({round(bb[1]) for bb in opt.values()})
        dx = (xs[1] - xs[0]) if len(xs) > 1 else 70; dy = (ys[1] - ys[0]) if len(ys) > 1 else 48
        o = {L: [round((bb[0] - 4) / W * 100, 2), round((bb[1] - dy * .3) / H * 100, 2), round((dx - 4) / W * 100, 2), round(dy * .95 / H * 100, 2)] for L, bb in opt.items()}
        qs.append({'t': 'o', 'n': n, 'k': key[n], 'o': o, 'nb': [round(nb[0] / W * 100, 2), round(nb[1] / H * 100, 2)]})
    assert len(qs) == len(key), (key, qs)
    return qs
GY = 20 * 841.89 / 595.28
def pc(b):
    return [round(b[0] / 20 * 100, 2), round(b[1] / GY * 100, 2), round((b[2] - b[0]) / 20 * 100, 2), round((b[3] - b[1]) / GY * 100, 2)]
def kt_q(x):
    if x is None:
        return None
    if isinstance(x, list):
        return {'t': 'z', 'a': [pc(a) for a, z in x], 'z': pc(x[0][1]), 'c': 1}
    if x[0] == 'y':
        return {'t': 'z', 'a': [], 'z': pc(x[1]), 'c': 1, 'ny': 1}
    if x[0] == 'c':
        return {'t': 'c', 'k': x[1], 'ch': x[2], 'u': x[3]}
    if x[0] == 's':
        return {'t': 's', 'k': x[1], 'b': [pc(b) for b in x[2]]}
    if x[0] == 'n':
        return {'t': 'n', 'k': x[1], 'u': x[2]}
    if x[0] == 'm':
        return {'t': 'm', 'l': pc(x[1]), 'r': pc(x[2])}
    return {'t': 'z', 'a': [pc(x[0])], 'z': pc(x[1])}


# ---------- sayfaları soru soru kesme (yeşil kitapla aynı görünüm) ----------
def boxes_of(x):
    if x['t'] == 'o': return list(x['o'].values())
    if x['t'] == 'z': return x['a'] + [x['z']]
    if x['t'] == 's': return x['b']
    if x['t'] == 'm': return [x['l'], x['r']]
    return []
def ext(bs):
    return [min(b[0] for b in bs), min(b[1] for b in bs), max(b[0] + b[2] for b in bs), max(b[1] + b[3] for b in bs)]
def shift(r, c):
    cw, ch = c[2] - c[0], c[3] - c[1]
    return [round((r[0] - c[0]) / cw * 100, 2), round((r[1] - c[1]) / ch * 100, 2), round(r[2] / cw * 100, 2), round(r[3] / ch * 100, 2)]
def move(x, c):
    x = dict(x); x.pop('nb', None)
    if x['t'] == 'o': x['o'] = {L: shift(r, c) for L, r in x['o'].items()}
    elif x['t'] == 'z': x['a'] = [shift(r, c) for r in x['a']]; x['z'] = shift(x['z'], c)
    elif x['t'] == 's': x['b'] = [shift(r, c) for r in x['b']]
    elif x['t'] == 'm': x['l'] = shift(x['l'], c); x['r'] = shift(x['r'], c)
    return x
def cut(doc, pno, c, name):
    pg = doc[pno]; R = pg.rect
    clip = pymupdf.Rect(R.width * c[0] / 100, R.height * c[1] / 100, R.width * c[2] / 100, R.height * c[3] / 100)
    z = 1100 / R.width
    pg.get_pixmap(matrix=pymupdf.Matrix(z, z), clip=clip).save(f'{OUT}/{name}.jpg', jpg_quality=76)
    return f'{OUT}/{name}.jpg'
def split(doc, it, pre, prompt):
    qs = [x for x in it.get('qs') or [] if x]
    pos = [x for x in qs if boxes_of(x)]
    p, out = it['p'], []
    if len(qs) == 2 and all(x['t'] == 'l' for x in qs):  # üst üste iki çıkmış soru: ortadaki boşluktan böl
        import numpy as np
        pg = doc[p - 1]; pix = pg.get_pixmap(matrix=pymupdf.Matrix(1.2, 1.2))
        a = np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width, pix.n)[:, :, :3].min(2)
        dark = (a < 200).sum(1); Hh = pix.height
        lo, hi = int(Hh * .38), int(Hh * .62)
        m = min(range(lo, hi), key=lambda y: (dark[y], abs(y - Hh / 2)))
        mid = m * 100 / Hh
        res = []
        for k, (x, c) in enumerate(zip(qs, [[3, 3, 97, mid], [3, mid, 97, 96]])):
            res.append({'img': cut(doc, p - 1, c, f'{pre}{p:03d}_{k + 1}'), 'say': it['say'], 'tx': prompt, 'lbl': f"Sayfa {p} · Soru {k + 1}", 'p': p, 'qs': [x]})
        return res
    if not pos or len(pos) != len(qs) or any(x['t'] == 'm' for x in qs):
        it = dict(it); it['img'] = cut(doc, p - 1, [3, 4, 97, 95], f'{pre}{p:03d}'); it['tx'] = prompt
        it['qs'] = [x for x in it.get('qs') or []] or None
        if it['qs']:
            it['qs'] = [move(x, [3, 4, 97, 95]) if x and boxes_of(x) else x for x in it['qs']]
        return [it]
    if pre == 'mk':  # iki sütun: soru numarasından aynı sütundaki bir sonraki soruya kadar
        for x in qs:
            col = 0 if x['nb'][0] < 50 else 1
            nxt = [y['nb'][1] for y in qs if (y['nb'][0] < 50) == (col == 0) and y['nb'][1] > x['nb'][1]]
            y1 = min(nxt) - 1 if nxt else 96
            c = [2 if col == 0 else 50.5, x['nb'][1] - 1.5, 49.3 if col == 0 else 98, y1]
            out.append((x, c))
    else:  # yatay şeritler: kesim yerleri sayfadaki tamamen boş satırlardan seçilir
        import numpy as np
        pg = doc[p - 1]; pix = pg.get_pixmap(matrix=pymupdf.Matrix(1.2, 1.2))
        a = np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width, pix.n)[:, :, :3].min(2)[:, int(pix.width * .02):int(pix.width * .98)]
        blank = (a < 200).sum(1) <= 1
        Hh = pix.height
        def runs(y0, y1):  # [y0,y1] yüzde aralığındaki boş satır dizileri (başlangıç, bitiş) yüzde
            r, st = [], None
            for y in range(max(0, int(y0 * Hh / 100)), min(Hh, int(y1 * Hh / 100))):
                if blank[y] and st is None: st = y
                if not blank[y] and st is not None: r.append((st, y)); st = None
            if st is not None: r.append((st, min(Hh, int(y1 * Hh / 100))))
            return [(u * 100 / Hh, v * 100 / Hh) for u, v in r if v - u >= max(3, Hh * .012)]
        ex = sorted(((ext(boxes_of(x)), x) for x in qs), key=lambda e: e[0][1])
        groups = []  # aynı yükseklikte (yan yana) duran sorular bir grup
        for e, x in ex:
            if groups and e[1] < groups[-1]['b'] - 1 and all(e[0] >= f[2] or e[2] <= f[0] for f, _ in groups[-1]['m']):
                groups[-1]['m'].append((e, x)); groups[-1]['b'] = max(groups[-1]['b'], e[3]); groups[-1]['t'] = min(groups[-1]['t'], e[1])
            else:
                groups.append({'t': e[1], 'b': e[3], 'm': [(e, x)]})
        cuts = []
        for k in range(len(groups) - 1):
            rr = runs(groups[k]['b'], groups[k + 1]['t'])
            cuts.append(sum(max(rr, key=lambda r: r[1] - r[0])) / 2 if rr else (groups[k]['b'] + groups[k + 1]['t']) / 2)
        rr = runs(3, groups[0]['t']); top = (rr[-1][0] + rr[-1][1]) / 2 if rr else 4
        rr = runs(groups[-1]['b'], 97); bot = (rr[0][0] + rr[0][1]) / 2 if rr else 95
        bounds = [top] + cuts + [bot]
        for k in range(1, len(bounds)):  # sıralı ve en az %4 yükseklik
            bounds[k] = max(bounds[k], bounds[k - 1] + 4)
        for k, g in enumerate(groups):
            m = sorted(g['m'], key=lambda t: t[0][0])
            xs = [2] + [(m[i][0][2] + m[i + 1][0][0]) / 2 for i in range(len(m) - 1)] + [98]
            for i, (e, x) in enumerate(m):
                out.append((x, [xs[i], bounds[k], xs[i + 1], bounds[k + 1]]))
    res = []
    for k, (x, c) in enumerate(out):
        name = f'{pre}{p:03d}_{k + 1}'
        res.append({'img': cut(doc, p - 1, c, name), 'say': it['say'], 'tx': prompt, 'lbl': f"Sayfa {p} · Soru {k + 1}", 'p': p, 'qs': [move(x, c)]})
    return res

# ---------- 2. Markaj (soru soru) ----------
d = pymupdf.open(MK)
MKL = {21: 'Desen tamamlama', 22: 'Küp sayısı ve küp açınımı', 24: 'Sudoku', 25: 'Sözel şifreleme'}
mk_learn = [{'img': page_img(d, i - 1, f'mk{i:03d}'), 'say': f'{t}. Çözümlü örneğe bakalım.', 'p': i} for i, t in MKL.items()]
mk_play = []
for i in [7, 8, 9, 10, 12, 13, 14, 16, 17, 18, 19]:
    t = clean(d[i - 1].get_text())
    mk_play.append({'img': page_img(d, i - 1, f'mk{i:03d}'), 'say': t, 'lbl': f'Sayfa {i}', 'p': i, 'qs': mk_qs(d[i - 1], A.MK[i])})
d = pymupdf.open(MK)
mk_play = [y for it in mk_play for y in split(d, it, 'mk', '')]
books.append({'id': 'mk', 't': 'Markaj BİLSEM Çözümlü Soru Bankası', 'i': '📘', 'learn': mk_learn, 'play': mk_play})
print('MK', len(mk_learn), len(mk_play))

# ---------- 3. 1. Sınıflar için BİLSEM Kitabı (sayfa sayfa) ----------
d = pymupdf.open(KT)
KTL_ = {7: '1. bölüm: İlişkilendirme', 18: '2. bölüm: Örüntüler', 28: '3. bölüm: Benzetim', 37: '4. bölüm: Hafıza', 49: '5. bölüm: Üç boyut', 55: '6. bölüm: Şifreleme', 92: '7. bölüm: Eksik parça', 111: '8. bölüm: Çıkmış sorular'}
kt_learn = [{'img': page_img(d, i - 1, f'kt{i:03d}'), 'say': t + '.', 'p': i} for i, t in KTL_.items()]
skip = {1, 2, 3, 4, 5, 6, 7, 17, 18, 27, 28, 36, 37, 48, 49, 53, 55, 65, 92, 110, 111, 112, 129, 130, 131, 132}
kt_play = []
for i in range(1, d.page_count + 1):
    if i in skip:
        continue
    t = re.sub(r'^\s*\d+\s*', '', re.sub(r'\b\d+\b', ' ', clean(d[i - 1].get_text()))).strip()
    t = re.sub(r'(\bA\.|\bB\.|\bC\.|\bD\.)', ' ', t)
    t = re.sub(r'\s+', ' ', t).strip()
    if not t:
        t = 'Soruyu dikkatle incele ve doğru cevabı bul.'
    if 112 < i < 129:
        t = 'Çıkmış soru. ' + t
    it = {'img': page_img(d, i - 1, f'kt{i:03d}'), 'say': t, 'lbl': f'Sayfa {i}', 'p': i}
    if i in A.KTL:
        it['qs'] = [{'t': 'l', 'n': n, 'k': k} for n, k in A.KTL[i].items()]
    elif i in A.KT:
        it['qs'] = [kt_q(x) for x in A.KT[i]]
    kt_play.append(it)
d = pymupdf.open(KT)
kt_play = [y for it in kt_play for y in split(d, it, 'kt', re.sub(r'\s*\?$', '?', it['say'].split('?')[0] + '?') if '?' in it['say'] else '')]
books.append({'id': 'kt', 't': '1. Sınıflar için BİLSEM Kitabı', 'i': '📙', 'learn': kt_learn, 'play': kt_play})
print('KT', len(kt_learn), len(kt_play))

with open(f'{OUT}/data.js', 'w', encoding='utf-8') as f:
    f.write('/* Demet Öğretmen: tools/build_demet.py ile üretildi */\nwindow.DEMET=' + json.dumps(books, ensure_ascii=False, separators=(',', ':')) + ';\n')
