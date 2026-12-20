# Science figures (graphs, grids, circuits)
import math
from figs import svg, L, T, P
INK = '#111'; NAVY = '#1f3c88'

def xy(series, xmin, xmax, xstep, ymin, ymax, ystep, xlab, ylab, mm=96, labels=None):
    """series: list of point lists [(x, y), ...] drawn as straight segments."""
    w, h = 360, 250; x0, y0, x1, y1 = 58, 14, w - 18, h - 46
    sx = (x1 - x0) / (xmax - xmin); sy = (y1 - y0) / (ymax - ymin)
    X = lambda v: x0 + (v - xmin) * sx; Y = lambda v: y1 - (v - ymin) * sy
    b = ''
    v = ymin
    while v <= ymax + 1e-9:
        b += L(x0, Y(v), x1, Y(v), 0.6, c='#ddd') + T(x0 - 6, Y(v) + 4, f'{v:g}', 'end', 11); v += ystep
    v = xmin
    while v <= xmax + 1e-9:
        b += L(X(v), y0, X(v), y1, 0.6, c='#eee') + T(X(v), y1 + 16, f'{v:g}', size=11); v += xstep
    for s in series:
        b += P([(X(a), Y(c)) for a, c in s], 2, close=False, c=NAVY)
    for (a, c, s) in (labels or []):
        b += T(X(a), Y(c), s, size=11, c=NAVY, bold=True)
    b += L(x0, y0 - 4, x0, y1, 1.3) + L(x0, y1, x1 + 4, y1, 1.3) + T((x0 + x1) / 2, h - 10, xlab, size=12)
    b += f'<text x="14" y="{(y0+y1)/2:.0f}" transform="rotate(-90 14 {(y0+y1)/2:.0f})" text-anchor="middle" font-size="12">{ylab}</text>'
    return svg(w, h, b, mm)

def grid(xmin, xmax, xstep, ymin, ymax, ystep, w_mm, h_mm, xname, yname, pts=None, curve=None, mark=None):
    """2 mm graph paper in mm units. pts: plotted crosses; curve: function drawn smoothly; mark: list of dashed construction lines [((x1,y1),(x2,y2)),...]"""
    pad_l, pad_t = 16, 6
    sx = w_mm / (xmax - xmin); sy = h_mm / (ymax - ymin)
    X = lambda x: pad_l + (x - xmin) * sx; Yv = lambda y: pad_t + (ymax - y) * sy
    b = ''
    for i in range(0, int(round(w_mm)) + 1, 2):
        b += L(pad_l + i, pad_t, pad_l + i, pad_t + h_mm, 0.35 if i % 10 else 0.6, c='#7a9cc6' if i % 10 else '#3d6aa6')
    for j in range(0, int(round(h_mm)) + 1, 2):
        b += L(pad_l, pad_t + j, pad_l + w_mm, pad_t + j, 0.35 if j % 10 else 0.6, c='#7a9cc6' if j % 10 else '#3d6aa6')
    b += L(X(xmin), Yv(ymin), X(xmax) + 3, Yv(ymin), 0.9) + L(X(xmin), Yv(ymin), X(xmin), Yv(ymax) - 3, 0.9)
    v = xmin
    while v <= xmax + 1e-9:
        b += T(X(v), Yv(ymin) + 5, f'{v:g}', 'middle', 3.4); v += xstep
    v = ymin
    while v <= ymax + 1e-9:
        b += T(X(xmin) - 1.8, Yv(v) + 1.2, f'{v:g}', 'end', 3.4); v += ystep
    b += T(pad_l + w_mm / 2, Yv(ymin) + 10.5, xname, 'middle', 3.8) + T(X(xmin) + 2, Yv(ymax) - 2, yname, 'start', 3.8)
    for x, y in (pts or []):
        cx, cy = X(x), Yv(y)
        b += L(cx - 1.4, cy - 1.4, cx + 1.4, cy + 1.4, 0.5, c='#c0262d') + L(cx - 1.4, cy + 1.4, cx + 1.4, cy - 1.4, 0.5, c='#c0262d')
    if curve:
        n = 80; pp = [(X(xmin + (xmax - xmin) * k / n), Yv(curve(xmin + (xmax - xmin) * k / n))) for k in range(n + 1)]
        b += P(pp, 0.7, close=False, c='#c0262d')
    for (a, c_), (d, e) in (mark or []):
        b += L(X(a), Yv(c_), X(d), Yv(e), 0.45, dash='1.5,1', c='#c0262d')
    W = w_mm + pad_l + 8
    return svg(W, h_mm + pad_t + 14, b, W, 'fig grid')

# ---- circuit symbols (pixel units) ----
def cell(x, y, w=14):
    return (L(x - 30, y, x - 4, y) + L(x - 4, y - 14, x - 4, y + 14, 2) + L(x + 4, y - 7, x + 4, y + 7, 4) + L(x + 4, y, x + 30, y))
def resistor(x, y, lab, horiz=True):
    if horiz:
        return f'<rect x="{x-22}" y="{y-8}" width="44" height="16" fill="#fff" stroke="{INK}" stroke-width="1.6"/>' + T(x, y - 14, lab, size=12)
    return f'<rect x="{x-8}" y="{y-22}" width="16" height="44" fill="#fff" stroke="{INK}" stroke-width="1.6"/>' + T(x + 14, y + 4, lab, 'start', 12)
def meter(x, y, s):
    return f'<circle cx="{x}" cy="{y}" r="11" fill="#fff" stroke="{INK}" stroke-width="1.6"/>' + T(x, y + 4.5, s, size=12, bold=True)

def circuit_series_parallel(V='12 V', r1='4.0 Ω', r2='6.0 Ω', r3='12 Ω', mm=88):
    b = ''
    # outer loop
    b += L(40, 40, 300, 40) + L(40, 40, 40, 190) + L(40, 190, 120, 190) + L(180, 190, 300, 190) + L(300, 40, 300, 70) + L(300, 160, 300, 190)
    b += f'<rect x="114" y="174" width="72" height="32" fill="#fff" stroke="none"/>' + cell(150, 190) + T(150, 220, V, size=12)
    b += resistor(120, 40, r1) + meter(220, 40, 'A')
    # parallel block on right side
    b += L(300, 70, 250, 70) + L(300, 70, 350, 70) + L(250, 70, 250, 160) + L(350, 70, 350, 160) + L(250, 160, 350, 160) + L(300, 160, 300, 160)
    b += resistor(250, 115, r2, False) + resistor(350, 115, r3, False)
    return svg(400, 232, b, mm)
