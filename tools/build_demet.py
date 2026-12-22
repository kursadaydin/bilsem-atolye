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
        col = [(L, bb) for L, bb in lets if abs(bb[0] - nb[0]) < 60 or (bb[0] > nb[0] and bb[0] - nb[0] < 260)]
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
        qs.append({'t': 'o', 'n': n, 'k': key[n], 'o': o})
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

# ---------- 2. Markaj (sayfa sayfa) ----------
d = pymupdf.open(MK)
MKL = {21: 'Desen tamamlama', 22: 'Küp sayısı ve küp açınımı', 24: 'Sudoku', 25: 'Sözel şifreleme'}
mk_learn = [{'img': page_img(d, i - 1, f'mk{i:03d}'), 'say': f'{t}. Çözümlü örneğe bakalım.', 'p': i} for i, t in MKL.items()]
mk_play = []
for i in [7, 8, 9, 10, 12, 13, 14, 16, 17, 18, 19]:
    t = clean(d[i - 1].get_text())
    mk_play.append({'img': page_img(d, i - 1, f'mk{i:03d}'), 'say': t, 'lbl': f'Sayfa {i}', 'p': i, 'qs': mk_qs(d[i - 1], A.MK[i])})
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
books.append({'id': 'kt', 't': '1. Sınıflar için BİLSEM Kitabı', 'i': '📙', 'learn': kt_learn, 'play': kt_play})
print('KT', len(kt_learn), len(kt_play))

with open(f'{OUT}/data.js', 'w', encoding='utf-8') as f:
    f.write('/* Demet Öğretmen: tools/build_demet.py ile üretildi */\nwindow.DEMET=' + json.dumps(books, ensure_ascii=False, separators=(',', ':')) + ';\n')
