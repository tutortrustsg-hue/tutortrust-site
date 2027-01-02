# Black-and-white line-art comic panels for Chinese picture compositions (6 panels, the last one a question mark).
import math
INK = '#111'
DEFS = ('<defs><pattern id="hx" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3.2" height="3.2" fill="#fff"/><line x1="0" y1="0" x2="0" y2="3.2" stroke="#111" stroke-width="1"/></pattern>'
        '<pattern id="dt" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#fff"/><circle cx="2" cy="2" r=".75" fill="#111"/></pattern>'
        '<pattern id="gr" width="3" height="3" patternUnits="userSpaceOnUse"><rect width="3" height="3" fill="#d4d4d4"/><circle cx="1.5" cy="1.5" r=".5" fill="#555"/></pattern></defs>')

DIM = dict(kid=dict(th=12, sh=12, to=21, ua=9.5, fa=9.5, r=9.5, w=5, ws=8.5, wh=7.5),
           adult=dict(th=16, sh=16, to=27, ua=13, fa=12, r=10, w=5.5, ws=10, wh=9),
           old=dict(th=14, sh=14, to=23, ua=11.5, fa=11, r=9.8, w=5.4, ws=9.5, wh=9))
KIND = dict(boy='kid', girl='kid', granny='old', man='adult', woman='adult', officer='adult')

def V(a, L, d):
    r = math.radians(a)
    return d * math.sin(r) * L, math.cos(r) * L

def tube(pts, w, fill='#fff', cap='round'):
    p = 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts)
    return (f'<path d="{p}" fill="none" stroke="{INK}" stroke-width="{w + 2.6}" stroke-linejoin="round" stroke-linecap="{cap}"/>'
            f'<path d="{p}" fill="none" stroke="{fill}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="{cap}"/>')

def chain(x, y, a1, L1, a2, L2, d):
    dx, dy = V(a1, L1, d); x1, y1 = x + dx, y + dy
    dx, dy = V(a2, L2, d)
    return [(x, y), (x1, y1), (x1 + dx, y1 + dy)]

POSE = dict(stand=((-4, 0), (4, 0)), walk=((-22, -38), (24, 6)), sit=((90, 0), (88, 2)), run=((-40, -80), (60, 10)),
            kneel=((80, -10), (-10, -95)), stoop=((-8, 2), (10, 0)))
ARMS = dict(down=((6, 4), (-4, -2)), swing=((-25, -10), (30, 50)), phone=((10, 120), (25, 125)), hold=((25, 95), (35, 90)),
            offer=((10, 20), (70, 85)), wave=((10, 15), (150, 175)), scratch=((10, 25), (160, 250)), hands_up=((140, 170), (145, 175)),
            flail=((140, 200), (110, 70)), heavy=((2, 0), (-6, -2)), give=((15, 40), (80, 88)), point=((10, 20), (85, 92)),
            lap=((8, 70), (14, 78)), strap=((10, 30), (170, 180)), cross=((20, 110), (30, 115)))

def head(cx, cy, r, d, kind, expr):
    h = ''
    # ear (back side) and face
    h += f'<circle cx="{cx - d * (r - 1.5):.1f}" cy="{cy + 1:.1f}" r="2.4" fill="#fff" stroke="{INK}" stroke-width="1.2"/>'
    if kind == 'girl':
        h += f'<ellipse cx="{cx - d * (r + 2.5):.1f}" cy="{cy - 1:.1f}" rx="3.6" ry="7" fill="{INK}" transform="rotate({-d * 25} {cx - d * (r + 2.5):.1f} {cy - 1:.1f})"/>'
    if kind == 'granny':
        h += f'<circle cx="{cx - d * 3:.1f}" cy="{cy - r - 1.5:.1f}" r="4.2" fill="#fff" stroke="{INK}" stroke-width="1.3"/>'
    h += f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r}" fill="#fff" stroke="{INK}" stroke-width="1.5"/>'
    sw = 1 if d == 1 else 0
    bx, fx = cx - d * r, cx + d * (r - .6)
    if kind in ('boy', 'man', 'officer', 'girl', 'woman'):
        long = kind in ('girl', 'woman')
        p = (f'M{bx - d * .6:.1f} {cy + (6 if long else 2):.1f} L{bx:.1f} {cy - 1:.1f} A{r} {r} 0 0 {sw} {fx:.1f} {cy - 3.5:.1f} '
             f'L{cx + d * 5:.1f} {cy - 5.2:.1f} L{cx + d * 3:.1f} {cy - 3.6:.1f} L{cx + d * 0.5:.1f} {cy - 5.4:.1f} L{cx - d * 2.5:.1f} {cy - 3.2:.1f} '
             f'L{cx - d * 4.5:.1f} {cy - 1:.1f} L{cx - d * 5.5:.1f} {cy + (7 if long else 3):.1f} Z')
        h += f'<path d="{p}" fill="{INK}"/>'
    if kind == 'granny':
        h += (f'<path d="M{bx:.1f} {cy + 2:.1f} A{r} {r} 0 0 {sw} {fx:.1f} {cy - 3:.1f} Q{cx + d * 2:.1f} {cy - 6:.1f} {cx - d * 3:.1f} {cy - 3:.1f} Q{cx - d * 5:.1f} {cy:.1f} {cx - d * 6:.1f} {cy + 4:.1f} Z" fill="#fff" stroke="{INK}" stroke-width="1.3"/>'
              f'<path d="M{cx - d * 1:.1f} {cy - r + 1:.1f} q{d * 3} 3 {d * 7} 3 M{cx - d * 4:.1f} {cy - r + 2.5:.1f} q{d * 1} 4 {d * 2} 6" stroke="{INK}" stroke-width=".9" fill="none"/>')
    if kind == 'officer':
        h += (f'<path d="M{cx - d * (r + 1):.1f} {cy - 3:.1f} Q{cx:.1f} {cy - r - 7:.1f} {cx + d * (r + 1):.1f} {cy - 3:.1f} Z" fill="#444" stroke="{INK}" stroke-width="1.2"/>'
              f'<path d="M{cx + d * 2:.1f} {cy - 3:.1f} L{cx + d * (r + 6):.1f} {cy - 1.5:.1f}" stroke="{INK}" stroke-width="2.4"/><circle cx="{cx + d * 1:.1f}" cy="{cy - 7:.1f}" r="1.5" fill="#fff"/>')
    ex, ey = cx + d * 3, cy + .5
    e1, e2 = ex - 3.2, ex + 3.2
    if expr == 'sleep':
        h += f'<path d="M{e1 - 1.4:.1f} {ey:.1f} q1.4 1.4 2.8 0 M{e2 - 1.4:.1f} {ey:.1f} q1.4 1.4 2.8 0" stroke="{INK}" stroke-width="1.1" fill="none"/>'
    elif expr == 'happy':
        h += f'<path d="M{e1 - 1.5:.1f} {ey + .6:.1f} q1.5 -2 3 0 M{e2 - 1.5:.1f} {ey + .6:.1f} q1.5 -2 3 0" stroke="{INK}" stroke-width="1.2" fill="none"/>'
    else:
        lift = -1 if expr == 'think' else 0
        h += f'<circle cx="{e1:.1f}" cy="{ey + lift:.1f}" r="1.25" fill="{INK}"/><circle cx="{e2:.1f}" cy="{ey + lift:.1f}" r="1.25" fill="{INK}"/>'
    if kind == 'granny':
        h += f'<circle cx="{e1:.1f}" cy="{ey:.1f}" r="2.4" fill="none" stroke="{INK}" stroke-width=".9"/><circle cx="{e2:.1f}" cy="{ey:.1f}" r="2.4" fill="none" stroke="{INK}" stroke-width=".9"/><path d="M{e1 + 2.4:.1f} {ey:.1f} h1.6" stroke="{INK}" stroke-width=".9"/>'
    if expr in ('worried', 'sad'):
        h += f'<path d="M{e1 - 1.8:.1f} {ey - 3.2:.1f} l3 -1.4 M{e2 + 1.8:.1f} {ey - 3.2:.1f} l-3 -1.4" stroke="{INK}" stroke-width="1"/>'
    if expr == 'surprised':
        h += f'<path d="M{e1 - 1.5:.1f} {ey - 4:.1f} q1.5 -1.4 3 0 M{e2 - 1.5:.1f} {ey - 4:.1f} q1.5 -1.4 3 0" stroke="{INK}" stroke-width="1" fill="none"/>'
    mx, my = cx + d * 3.2, cy + 5.2
    h += {'smile': f'<path d="M{mx - 2.6:.1f} {my - .8:.1f} Q{mx:.1f} {my + 1.8:.1f} {mx + 2.6:.1f} {my - .8:.1f}" stroke="{INK}" stroke-width="1.2" fill="none"/>',
          'happy': f'<path d="M{mx - 3:.1f} {my - 1:.1f} Q{mx:.1f} {my + 4.2:.1f} {mx + 3:.1f} {my - 1:.1f} Z" fill="{INK}"/>',
          'surprised': f'<ellipse cx="{mx:.1f}" cy="{my:.1f}" rx="1.6" ry="2.1" fill="{INK}"/>',
          'worried': f'<path d="M{mx - 2.6:.1f} {my:.1f} q1.3 -1.3 2.6 0 q1.3 1.3 2.6 0" stroke="{INK}" stroke-width="1.1" fill="none"/>',
          'sad': f'<path d="M{mx - 2.4:.1f} {my + 1:.1f} Q{mx:.1f} {my - 1.4:.1f} {mx + 2.4:.1f} {my + 1:.1f}" stroke="{INK}" stroke-width="1.1" fill="none"/>',
          'sleep': f'<path d="M{mx - 1.5:.1f} {my:.1f} h3" stroke="{INK}" stroke-width="1.1"/>',
          'think': f'<path d="M{mx - 2:.1f} {my:.1f} l4 -.8" stroke="{INK}" stroke-width="1.1"/>',
          'neutral': f'<path d="M{mx - 2:.1f} {my:.1f} h4" stroke="{INK}" stroke-width="1.1"/>'}.get(expr, '')
    if expr in ('worried', 'sweat'):
        h += f'<path d="M{cx - d * (r - 1):.1f} {cy - r + 1:.1f} q-1.6 3 0 4 q1.6 -1 0 -4z" fill="#fff" stroke="{INK}" stroke-width=".9" transform="translate({-d * 3} -2)"/>'
    return h

def fig(x, y, d=1, kind='boy', pose='stand', arms='down', expr='smile', lean=None, bag=False, info=None, s=1.3):
    inf = {}
    body = _fig(x, y, d, kind, pose, arms, expr, lean, bag, inf)
    if info is not None:
        T = lambda p: (x + (p[0] - x) * s, y + (p[1] - y) * s)
        info.update(hb=T(inf['hb']), hf=T(inf['hf']), head=T(inf['head']), top=y + (inf['top'] - y) * s, hip=T(inf['hip']))
    return f'<g transform="translate({x} {y}) scale({s}) translate({-x} {-y})">{body}</g>'

def _fig(x, y, d, kind, pose, arms, expr, lean, bag, info):
    """x, y = point between the feet on the ground (or the hip on a seat when pose='sit'). d=1 faces right, -1 faces left."""
    D = DIM[KIND[kind]]
    legs = POSE[pose] if isinstance(pose, str) else pose
    am = ARMS[arms] if isinstance(arms, str) else arms
    if lean is None:
        lean = 14 if kind == 'granny' else 0
    lg = [chain(0, 0, a1, D['th'], a2, D['sh'], d) for a1, a2 in legs]
    drop = 0 if pose == 'sit' else max(p[2][1] for p in lg)
    hx, hy = x, y - drop
    lg = [[(px + hx + (i * 2 - 1) * d * 2.2, py + hy) for px, py in L] for i, L in enumerate(lg)]
    dx, dy = V(180 - lean, D['to'], d)
    sx, sy = hx + dx, hy + dy
    W = D['w']
    pants = {'man': '#e5e5e5', 'officer': '#9ca3af', 'woman': '#fff', 'granny': '#fff'}.get(kind)
    out = ''
    def leg(L):
        s = tube(L, W, pants or '#fff')
        s += f'<ellipse cx="{L[2][0] + d * 2.2:.1f}" cy="{L[2][1] + .4:.1f}" rx="4.6" ry="2.6" fill="{INK}"/>'
        return s
    def arm(sxy, a):
        return tube(chain(sxy[0], sxy[1], a[0], D['ua'], a[1], D['fa'], d), W - .4)
    sb, sf = (sx - d * D['ws'] * .45, sy + 2), (sx + d * D['ws'] * .45, sy + 2)
    hands = [chain(sb[0], sb[1], am[0][0], D['ua'], am[0][1], D['fa'], d)[2], chain(sf[0], sf[1], am[1][0], D['ua'], am[1][1], D['fa'], d)[2]]
    if bag:
        out += f'<rect x="{(sx - d * 14) if d == 1 else sx + 3:.1f}" y="{sy - 1:.1f}" width="11" height="17" rx="2.5" fill="url(#hx)" stroke="{INK}" stroke-width="1.3" transform="rotate({-d * lean} {sx:.1f} {sy:.1f})"/>'
    out += arm(sb, am[0]) + leg(lg[0])
    # torso
    tw, bw = D['ws'], D['wh']
    top = {'granny': 'url(#dt)', 'officer': 'url(#gr)', 'woman': 'url(#dt)'}.get(kind, '#fff')
    out += f'<path d="M{sx - tw:.1f} {sy:.1f} Q{sx:.1f} {sy - 2.5:.1f} {sx + tw:.1f} {sy:.1f} L{hx + bw:.1f} {hy + 1:.1f} L{hx - bw:.1f} {hy + 1:.1f} Z" fill="{top}" stroke="{INK}" stroke-width="1.4" stroke-linejoin="round"/>'
    out += leg(lg[1])
    if kind in ('boy',):
        if pose == 'sit':
            for L in lg:
                mid = (L[0][0] + (L[1][0] - L[0][0]) * .5, L[0][1] + (L[1][1] - L[0][1]) * .5)
                out += tube([L[0], mid], W + 1.6, 'url(#hx)', 'butt')
            out += f'<rect x="{hx - bw - .5:.1f}" y="{hy - 3:.1f}" width="{2 * bw + 1:.1f}" height="6" fill="url(#hx)" stroke="{INK}" stroke-width="1.3"/>'
        else:
            out += (f'<path d="M{hx - bw - .5:.1f} {hy - 3:.1f} H{hx + bw + .5:.1f} L{hx + bw + 1.8:.1f} {hy + 8:.1f} H{hx + .8:.1f} L{hx:.1f} {hy + 3:.1f} L{hx - .8:.1f} {hy + 8:.1f} H{hx - bw - 1.8:.1f} Z" '
                    f'fill="url(#hx)" stroke="{INK}" stroke-width="1.3" stroke-linejoin="round"/>')
    if kind == 'girl':
        if pose == 'sit':
            for L in lg:
                mid = (L[0][0] + (L[1][0] - L[0][0]) * .8, L[0][1] + (L[1][1] - L[0][1]) * .8)
                out += tube([L[0], mid], W + 5, 'url(#hx)', 'butt')
        else:
            out += f'<path d="M{hx - bw:.1f} {hy - 4:.1f} L{hx + bw:.1f} {hy - 4:.1f} L{hx + bw + 4:.1f} {hy + 9:.1f} L{hx - bw - 4:.1f} {hy + 9:.1f} Z" fill="url(#hx)" stroke="{INK}" stroke-width="1.3"/>'
        out += f'<path d="M{sx - tw * .55:.1f} {sy + 1:.1f} L{hx - bw * .6:.1f} {hy - 3:.1f} M{sx + tw * .55:.1f} {sy + 1:.1f} L{hx + bw * .6:.1f} {hy - 3:.1f}" stroke="{INK}" stroke-width="2.4"/>'
    if kind in ('boy', 'man', 'officer'):
        out += f'<path d="M{sx - 3:.1f} {sy - 1:.1f} L{sx:.1f} {sy + 3.5:.1f} L{sx + 3:.1f} {sy - 1:.1f}" stroke="{INK}" stroke-width="1.1" fill="none"/>'
    if kind == 'officer':
        out += f'<path d="M{sx + d * 3:.1f} {sy + 6:.1f} l{d * 2.5} -1.5 l{d * 2.5} 1.5 l-{d * 1} 3.5 h-{d * 3} z" fill="#fff" stroke="{INK}" stroke-width=".8"/>'
    out += head(sx + d * 1.5, sy - D['r'] - 2, D['r'], d, kind, expr)
    out += arm(sf, am[1])
    if info is not None:
        info.update(hb=hands[0], hf=hands[1], head=(sx + d * 1.5, sy - D['r'] - 2), top=sy - 2 * D['r'] - 2, hip=(hx, hy))
    return out

# ---------- props ----------
def wallet(x, y, rot=0, open_=False):
    if open_:
        return (f'<g transform="rotate({rot} {x} {y})"><rect x="{x - 10}" y="{y - 6}" width="20" height="12" rx="2" fill="#555" stroke="{INK}" stroke-width="1.2"/>'
                f'<rect x="{x - 7}" y="{y - 11}" width="12" height="7" fill="#fff" stroke="{INK}" stroke-width="1"/><text x="{x - 1}" y="{y - 5.5}" font-size="5" text-anchor="middle">$50</text>'
                f'<rect x="{x - 3}" y="{y - 13}" width="12" height="7" fill="#fff" stroke="{INK}" stroke-width="1"/><text x="{x + 3}" y="{y - 7.5}" font-size="5" text-anchor="middle">$50</text>'
                f'<line x1="{x}" y1="{y - 6}" x2="{x}" y2="{y + 6}" stroke="#fff" stroke-width=".8"/></g>')
    return f'<g transform="rotate({rot} {x} {y})"><rect x="{x - 7}" y="{y - 4.5}" width="14" height="9" rx="2" fill="#555" stroke="{INK}" stroke-width="1.2"/><circle cx="{x + 4}" cy="{y}" r="1.2" fill="#fff"/></g>'
def phone(x, y):
    return f'<rect x="{x - 3}" y="{y - 5}" width="6" height="10" rx="1.4" fill="{INK}"/><rect x="{x - 2}" y="{y - 3.8}" width="4" height="7" fill="#9ca3af"/>'
def shopbag(x, y, fruit=True):
    s = f'<path d="M{x - 8} {y} L{x + 8} {y} L{x + 6} {y + 18} L{x - 6} {y + 18} Z" fill="#fff" stroke="{INK}" stroke-width="1.3"/><path d="M{x - 4} {y} q4 -7 8 0" fill="none" stroke="{INK}" stroke-width="1.2"/>'
    if fruit:
        s += f'<circle cx="{x - 3}" cy="{y - 1}" r="3.2" fill="#fff" stroke="{INK}"/><circle cx="{x + 3}" cy="{y - 1.5}" r="3.2" fill="#fff" stroke="{INK}"/><path d="M{x - 6} {y + 4} h12" stroke="{INK}" stroke-width=".8"/>'
    return s
def orange(x, y):
    return f'<circle cx="{x}" cy="{y}" r="3.3" fill="#fff" stroke="{INK}" stroke-width="1.1"/><path d="M{x} {y - 3.3} l.8 -1.6" stroke="{INK}"/>'
def schoolbag_ground(x, y):
    return f'<rect x="{x}" y="{y - 14}" width="14" height="14" rx="3" fill="url(#hx)" stroke="{INK}" stroke-width="1.3"/>'
def tree(x, g):
    return (f'<path d="M{x - 4} {g} L{x - 3} {g - 48} L{x + 3} {g - 48} L{x + 4} {g} Z" fill="#fff" stroke="{INK}" stroke-width="1.4"/><path d="M{x - 1} {g - 10} v-14 M{x + 1.5} {g - 30} v-8" stroke="{INK}" stroke-width=".8"/>'
            + ''.join(f'<circle cx="{x + dx}" cy="{g - 58 + dy}" r="{r}" fill="#fff" stroke="{INK}" stroke-width="1.4"/>' for dx, dy, r in ((-14, 4, 12), (13, 3, 12), (0, -8, 15), (-6, 8, 10), (7, 8, 10)))
            + f'<path d="M{x - 10} {g - 60} q3 -3 6 0 M{x + 6} {g - 66} q3 -3 6 0 M{x - 2} {g - 52} q3 -3 6 0" stroke="{INK}" stroke-width=".8" fill="none"/>')
def bench(x, y, w=60):
    return (f'<rect x="{x}" y="{y - 30}" width="{w}" height="5" fill="#fff" stroke="{INK}" stroke-width="1.3"/><rect x="{x}" y="{y - 22}" width="{w}" height="5" fill="#fff" stroke="{INK}" stroke-width="1.3"/>'
            f'<rect x="{x - 2}" y="{y - 13}" width="{w + 4}" height="5" fill="#fff" stroke="{INK}" stroke-width="1.3"/>'
            f'<path d="M{x + 4} {y - 32} V{y} M{x + w - 4} {y - 32} V{y}" stroke="{INK}" stroke-width="2.4"/>')
def bush(x, g, w=30):
    return ''.join(f'<circle cx="{x + i * w / 3}" cy="{g - 7 - (i % 2) * 3}" r="{w / 4}" fill="#fff" stroke="{INK}" stroke-width="1.2"/>' for i in range(4)) + f'<rect x="{x - w / 4}" y="{g - 6}" width="{w + w / 2}" height="6" fill="#fff"/><path d="M{x - w / 4} {g} h{w + w / 2}" stroke="{INK}" stroke-width="1.2"/>'
def bubble(x, y, w, h, text='', fs=9, tail=None):
    s = f'<rect x="{x - w / 2}" y="{y - h / 2}" width="{w}" height="{h}" rx="{h / 2}" fill="#fff" stroke="{INK}" stroke-width="1.3"/>'
    if tail:
        tx, ty = tail
        s += f'<path d="M{x - 4} {y + h / 2 - 1} L{tx} {ty} L{x + 4} {y + h / 2 - 1}" fill="#fff" stroke="{INK}" stroke-width="1.3"/><path d="M{x - 3.5} {y + h / 2 - 1.2} h7" stroke="#fff" stroke-width="2"/>'
    if text:
        s += f'<text x="{x}" y="{y + fs * .36}" text-anchor="middle" font-size="{fs}" font-weight="600">{text}</text>'
    return s
def thought(x, y, w, h, inner, src):
    sx, sy = src
    s = f'<ellipse cx="{x}" cy="{y}" rx="{w / 2}" ry="{h / 2}" fill="#fff" stroke="{INK}" stroke-width="1.3"/>'
    for k, r in ((.35, 3.2), (.65, 2.2)):
        s += f'<circle cx="{sx + (x - sx) * (1 - k) * .55:.1f}" cy="{sy + (y + h / 2 - sy) * (1 - k):.1f}" r="{r}" fill="#fff" stroke="{INK}" stroke-width="1.1"/>'
    return s + inner
def marks(x, y, kind='!'):
    if kind == '!':
        return f'<text x="{x}" y="{y}" font-size="15" font-weight="800" text-anchor="middle">!</text><path d="M{x - 9} {y - 6} l-4 -3 M{x + 9} {y - 6} l4 -3 M{x - 10} {y + 1} l-5 0 M{x + 10} {y + 1} l5 0" stroke="{INK}" stroke-width="1.2"/>'
    if kind == '?':
        return f'<text x="{x}" y="{y}" font-size="14" font-weight="800" text-anchor="middle">?</text>'
    if kind == 'zzz':
        return f'<text x="{x}" y="{y}" font-size="8" font-style="italic">z</text><text x="{x + 5}" y="{y - 6}" font-size="10" font-style="italic">z</text>'
    if kind == 'heart':
        return f'<path d="M{x} {y + 4} l-5 -5 c-3 -3 0 -7 5 -3 c5 -4 8 0 5 3 z" fill="#fff" stroke="{INK}" stroke-width="1.2"/>'
    return ''
def speed(x, y, n=3, d=1, L=14):
    return ''.join(f'<path d="M{x} {y + i * 6} h{-d * L}" stroke="{INK}" stroke-width="1.2"/>' for i in range(n))

# ---------- layout ----------
PW, PH = 200, 150
def frame(i, body):
    tag = f'<rect x="{PW - 17}" y="{PH - 15}" width="15" height="13" fill="#fff" stroke="{INK}" stroke-width="1.2"/><text x="{PW - 9.5}" y="{PH - 5}" text-anchor="middle" font-size="10" font-weight="700">{i}</text>'
    return (f'<svg viewBox="0 0 {PW} {PH}" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans CJK SC, Noto Sans SC, sans-serif" stroke-linecap="round" style="width:100%;height:auto;display:block">'
            f'{DEFS}<rect width="{PW}" height="{PH}" fill="#fff"/><clipPath id="c{i}"><rect width="{PW}" height="{PH}"/></clipPath><g clip-path="url(#c{i})">{body}</g>{tag}</svg>')
QMARK = (f'<text x="{PW / 2}" y="{PH / 2 + 38}" text-anchor="middle" font-size="120" font-weight="900" font-family="Arial Black, Arial, sans-serif" fill="{INK}">?</text>')
def grid(bodies):
    bodies = list(bodies) + [QMARK]
    cells = ''.join(f'<div style="border:1.6px solid #111;line-height:0">{frame(i, b)}</div>' for i, b in enumerate(bodies, 1))
    return f'<div class="pics" style="display:grid;grid-template-columns:repeat(3,1fr);gap:0;border:1.6px solid #111;margin:3mm 0;break-inside:avoid">{cells}</div>'
