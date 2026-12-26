# SVG diagrams for the practice papers. All "not drawn to scale" unless stated.
import math
INK = '#111'
def svg(w, h, body, width_mm=None, cls='fig'):
    if '<!--NTS-->' in body:
        body += f'<text x="{w-4}" y="{h+11}" text-anchor="end" font-size="10" fill="#555">Diagram not drawn to scale</text>'
        h += 16
    size = f'width="{width_mm}mm" height="{width_mm*h/w:.1f}mm"' if width_mm else f'width="{w}" height="{h}"'
    return f'<svg class="{cls}" viewBox="0 0 {w} {h}" {size} xmlns="http://www.w3.org/2000/svg" font-family="Inter, DejaVu Sans, sans-serif" font-size="13" stroke-linecap="round">{body}</svg>'
def L(x1, y1, x2, y2, w=1.6, dash=None, c=INK):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{c}" stroke-width="{w}"{d}/>'
def T(x, y, s, a='middle', size=13, it=False, bold=False, c=INK):
    st = ' font-style="italic" font-family="DejaVu Serif, serif"' if it else ''
    b = ' font-weight="700"' if bold else ''
    return f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{a}" font-size="{size}" fill="{c}"{st}{b}>{s}</text>'
def P(pts, w=1.6, fill='none', close=True, dash=None, c=INK):
    d = ' '.join(f'{x:.1f},{y:.1f}' for x, y in pts)
    tag = 'polygon' if close else 'polyline'
    ds = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<{tag} points="{d}" fill="{fill}" stroke="{c}" stroke-width="{w}" stroke-linejoin="round"{ds}/>'
def arc(cx, cy, r, a1, a2, w=1.2):
    # angles in degrees, maths convention (anticlockwise from +x), SVG y down
    x1, y1 = cx + r*math.cos(math.radians(a1)), cy - r*math.sin(math.radians(a1))
    x2, y2 = cx + r*math.cos(math.radians(a2)), cy - r*math.sin(math.radians(a2))
    large = 1 if (a2 - a1) % 360 > 180 else 0
    return f'<path d="M{x1:.1f},{y1:.1f} A{r},{r} 0 {large} 0 {x2:.1f},{y2:.1f}" fill="none" stroke="{INK}" stroke-width="{w}"/>'
def at(cx, cy, r, a):
    return cx + r*math.cos(math.radians(a)), cy - r*math.sin(math.radians(a))
def chevron(x, y, n=1, s=6):
    out = ''
    for i in range(n):
        xx = x + i*7
        out += P([(xx-s, y-s), (xx, y), (xx-s, y+s)], w=1.5, close=False)
    return out
def tick(x1, y1, x2, y2, n=1):
    mx, my = (x1+x2)/2, (y1+y2)/2
    dx, dy = x2-x1, y2-y1; ln = math.hypot(dx, dy); ux, uy = dx/ln, dy/ln; px, py = -uy, ux
    out = ''
    for i in range(n):
        o = (i - (n-1)/2) * 5
        cx, cy = mx + ux*o, my + uy*o
        out += L(cx - px*6, cy - py*6, cx + px*6, cy + py*6, 1.4)
    return out
NTS = lambda w, h: '<!--NTS-->'

# ---------- G3 Paper 1 ----------
def g3_parallel_zigzag():
    B, D = (260, 40), (260, 200)
    t, s = 132.0, 107.85
    E = (B[0] - 0.669*t, B[1] + 0.743*t)
    b = L(25, 40, 300, 40) + L(25, 200, 300, 200) + L(*B, *E) + L(*D, *E)
    b += chevron(110, 40) + chevron(110, 200)
    b += T(18, 45, 'A', 'end', it=True) + T(B[0]+2, 30, 'B', it=True) + T(18, 205, 'C', 'end', it=True) + T(D[0]+2, 220, 'D', it=True) + T(E[0]-10, E[1]+5, 'E', 'end', it=True)
    b += arc(*B, 26, 180, 228) + T(B[0]-44, B[1]+20, '48°', size=12)
    b += arc(*D, 26, 145, 180) + T(D[0]-46, D[1]-8, '35°', size=12)
    return svg(320, 240, b + NTS(320, 240), 95)

def composite_semi(lab_l, lab_w, unit='cm'):
    x0, y0, w, h = 60, 30, 190, 104
    r = h/2
    b = P([(x0+w, y0), (x0, y0), (x0, y0+h), (x0+w, y0+h)], close=False)
    b += f'<path d="M{x0+w},{y0} A{r},{r} 0 0 1 {x0+w},{y0+h}" fill="none" stroke="{INK}" stroke-width="1.6"/>'
    b += L(x0+w, y0, x0+w, y0+h, 1, '4 4')
    b += T(x0+w/2, y0-10, f'{lab_l} {unit}') + T(x0-8, y0+h/2+5, f'{lab_w} {unit}', 'end')
    return svg(330, 175, b + NTS(330, 175), 84)

def pie(sectors, size=78, r=95):
    cx, cy = 150, 130
    a = 90.0
    b = ''
    for lab, deg, txt in sectors:
        a2 = a - deg
        x1, y1 = at(cx, cy, r, a); x2, y2 = at(cx, cy, r, a2)
        large = 1 if deg > 180 else 0
        b += f'<path d="M{cx},{cy} L{x1:.1f},{y1:.1f} A{r},{r} 0 {large} 1 {x2:.1f},{y2:.1f} Z" fill="#fff" stroke="{INK}" stroke-width="1.5"/>'
        mid = a - deg/2
        if deg < 45:
            lx, ly = at(cx, cy, r + 30, mid); b += L(*at(cx, cy, r*0.8, mid), *at(cx, cy, r + 12, mid), 0.8)
        else:
            lx, ly = at(cx, cy, r*0.58, mid)
        b += T(lx, ly - 2, lab, size=11.5) + T(lx, ly + 13, txt, size=11.5)
        a = a2
    return svg(300, 260, b, size)

# ---------- G3 Paper 2 ----------
def graph_grid(xmin, xmax, ymin, ymax, xs_mm, ys_mm, line=None):
    # sizes in mm; 1 user unit = 1 mm
    pad_l, pad_t = 10, 6
    W = (xmax-xmin)*xs_mm; H = (ymax-ymin)*ys_mm
    b = ''
    for i in range(0, int(W)+1, 2):
        b += L(pad_l+i, pad_t, pad_l+i, pad_t+H, 0.35 if i % 10 else 0.6, c='#7a9cc6' if i % 10 else '#3d6aa6')
    for j in range(0, int(H)+1, 2):
        b += L(pad_l, pad_t+j, pad_l+W, pad_t+j, 0.35 if j % 10 else 0.6, c='#7a9cc6' if j % 10 else '#3d6aa6')
    X = lambda x: pad_l + (x-xmin)*xs_mm
    Y = lambda y: pad_t + (ymax-y)*ys_mm
    b += L(X(xmin), Y(0), X(xmax)+4, Y(0), 0.9) + L(X(0), Y(ymin), X(0), Y(ymax)-3, 0.9)
    b += T(X(xmax)+6, Y(0)+1.5, 'x', 'start', 5, True) + T(X(0), Y(ymax)-4, 'y', 'middle', 5, True)
    for x in range(xmin, xmax+1):
        b += L(X(x), Y(0), X(x), Y(0)+1.5, 0.6) + (T(X(x)-1.5, Y(0)+5, str(x).replace('-', '−'), 'middle', 3.6) if x != 0 else T(X(0)-1.8, Y(0)+5, '0', 'end', 3.6))
    for y in range(ymin, ymax+1):
        if y: b += L(X(0)-1.5, Y(y), X(0), Y(y), 0.6) + T(X(0)-2.2, Y(y)+1.3, str(y).replace('-', '−'), 'end', 3.6)
    if line:
        (x1, y1), (x2, y2) = line
        b += L(X(x1), Y(y1), X(x2), Y(y2), 0.7, c='#c0262d')
        b += T(X(x2)-2, Y(y2)+1, 'y = 2x − 3', 'end', 4.2, True, c='#c0262d')
    return svg(W + pad_l + 12, H + pad_t + 8, b, W + pad_l + 12, 'fig grid')

def construction(answer=False):
    # true scale: 1 unit = 1 mm. AB = 80 mm.
    Ax, Ay, Bx = 20, 78, 100
    b = L(Ax, Ay, Bx, Ay, 0.6) + T(Ax-2, Ay+5, 'A', 'end', 5, True) + T(Bx+2, Ay+5, 'B', 'start', 5, True)
    b += L(Ax, Ay-1.5, Ax, Ay+1.5, 0.5) + L(Bx, Ay-1.5, Bx, Ay+1.5, 0.5)
    b += T((Ax+Bx)/2, Ay+6, '8 cm', 'middle', 4)
    if answer:
        cx, cy = Ax + 44.219, Ay - 54.265
        b += L(Ax, Ay, cx, cy, 0.6) + L(Bx, Ay, cx, cy, 0.6) + T(cx, cy-2.5, 'C', 'middle', 5, True)
        b += L(Ax+40, Ay+8, Ax+40, Ay-62, 0.4, '1.5 1', c='#c0262d')
        ang = math.radians(50.8246/2)
        b += L(Ax, Ay, Ax + 85*math.cos(ang), Ay - 85*math.sin(ang), 0.4, '1.5 1', c='#1d4ed8')
        px, py = Ax+40, Ay - 40*math.tan(ang)
        b += f'<circle cx="{px:.2f}" cy="{py:.2f}" r="0.9" fill="#111"/>' + T(px+1.5, py-2, 'P', 'start', 4.5, True)
        b += T(Ax+41, Ay-58, 'perpendicular bisector of AB', 'start', 3, c='#c0262d') + T(Ax+80, Ay-38, 'bisector of ∠BAC', 'start', 3, c='#1d4ed8')
    return svg(130, 90, b, 130, 'fig grid')

def trap_prism():
    s = 10
    F = [(20, 130), (20+12*s, 130), (20+9*s, 90), (20+3*s, 90)]
    dx, dy = 110, -55
    Bk = [(x+dx, y+dy) for x, y in F]
    b = P(F)
    b += L(*F[1], *Bk[1]) + L(*F[2], *Bk[2]) + L(*F[3], *Bk[3])
    b += P([Bk[3], Bk[2], Bk[1]], close=False)
    b += L(*F[0], *Bk[0], 1.2, '5 4') + L(*Bk[0], *Bk[1], 1.2, '5 4') + L(*Bk[0], *Bk[3], 1.2, '5 4')
    b += L(F[3][0], F[3][1], F[3][0], 130, 1, '3 3')
    b += T(80, 84, '6 cm') + T(80, 146, '12 cm') + T(F[3][0]+4, 114, '4 cm', 'start', 12) + T(30, 108, '5 cm', 'end', 12)
    b += T(F[1][0]+dx/2+12, F[1][1]+dy/2+8, '20 cm', 'start')
    return svg(300, 160, b + NTS(300, 160), 88)

def bar_chart(labels, vals, ymax, step, ylab, xlab, w=330, h=220, width_mm=92, minor=None):
    x0, y0, x1, y1 = 52, 14, w-12, h-42
    n = len(labels); bw = (x1-x0)/n
    sc = (y1-y0)/ymax
    b = ''
    m = minor or step
    v = 0
    while v <= ymax + 1e-9:
        y = y1 - v*sc
        major = abs(v/step - round(v/step)) < 1e-9
        b += L(x0, y, x1, y, 0.8 if major else 0.4, c='#bbb' if major else '#ddd')
        if major: b += T(x0-6, y+4, f'{v:g}', 'end', 11)
        v += m
    for i, (lab, val) in enumerate(zip(labels, vals)):
        bx = x0 + i*bw + bw*0.2
        b += f'<rect x="{bx:.1f}" y="{y1-val*sc:.1f}" width="{bw*0.6:.1f}" height="{val*sc:.1f}" fill="#cfd9ea" stroke="{INK}" stroke-width="1.2"/>'
        b += T(x0 + i*bw + bw/2, y1+16, lab, size=11.5)
    b += L(x0, y0-4, x0, y1, 1.3) + L(x0, y1, x1, y1, 1.3)
    b += T(x0 + (x1-x0)/2, h-10, xlab, size=12)
    b += f'<text x="14" y="{(y0+y1)/2:.0f}" transform="rotate(-90 14 {(y0+y1)/2:.0f})" text-anchor="middle" font-size="12">{ylab}</text>'
    return svg(w, h, b, width_mm)

# ---------- G2 ----------
def straight_line_angles():
    O = (150, 130)
    b = L(20, 130, 285, 130)
    for a, lab in ((33, 'D'), (81, 'C')):
        x, y = at(*O, 112, a); b += L(*O, x, y) + T(*at(*O, 124, a), lab, it=True)
    b += T(14, 135, 'A', 'end', it=True) + T(291, 135, 'B', 'start', it=True) + T(O[0], 150, 'O', it=True)
    b += arc(*O, 30, 0, 33) + arc(*O, 24, 33, 81) + arc(*O, 30, 81, 180)
    b += T(*at(*O, 48, 15), 'x°', size=12) + T(*at(*O, 44, 57), '48°', size=12) + T(*at(*O, 48, 132), '3x°', size=12)
    return svg(310, 160, b + NTS(310, 160), 88)

def isosceles(apex_lab='40°', base_lab='', letters='PQR'):
    Pp, Q, R = (150, 20), (70, 170), (230, 170)
    b = P([Pp, Q, R]) + tick(*Pp, *Q) + tick(*Pp, *R)
    b += T(Pp[0], Pp[1]-6, letters[0], it=True) + T(Q[0]-8, Q[1]+8, letters[1], 'end', it=True) + T(R[0]+8, R[1]+8, letters[2], 'start', it=True)
    b += T(Pp[0], Pp[1]+38, apex_lab, size=12)
    if base_lab: b += T(Q[0]+30, Q[1]-8, base_lab, size=12)
    return svg(300, 190, b + NTS(300, 190), 70)

def parallel_transversal():
    Pp = (120, 60); d = (math.cos(math.radians(62)), math.sin(math.radians(62)))
    t = 110/d[1]; Q = (Pp[0]+d[0]*t, 170)
    E = (Pp[0]-d[0]*42, Pp[1]-d[1]*42); F = (Q[0]+d[0]*42, Q[1]+d[1]*42)
    b = L(20, 60, 300, 60) + L(20, 170, 300, 170) + L(*E, *F) + chevron(250, 60) + chevron(250, 170)
    b += T(14, 65, 'A', 'end', it=True) + T(306, 65, 'B', 'start', it=True) + T(14, 175, 'C', 'end', it=True) + T(306, 175, 'D', 'start', it=True)
    b += T(E[0]-6, E[1]-2, 'E', 'end', it=True) + T(F[0]+6, F[1]+4, 'F', 'start', it=True)
    b += T(Pp[0]-10, Pp[1]+16, 'P', 'end', it=True) + T(Q[0]-12, Q[1]+16, 'Q', 'end', it=True)
    b += arc(*Pp, 20, 0, 118) + T(Pp[0]+18, Pp[1]-20, '118°', 'start', 12)
    b += T(Pp[0]+34, Pp[1]+18, 'x°', 'start', 12) + T(Q[0]+22, Q[1]-10, 'y°', 'start', 12)
    return svg(320, 215, b + NTS(320, 215), 90)

def ext_angle():
    A, B, C, D = (120, 30), (30, 150), (200, 150), (300, 150)
    b = P([A, B, C]) + L(*C, *D)
    b += T(A[0], A[1]-8, 'A', it=True) + T(B[0]-8, B[1]+6, 'B', 'end', it=True) + T(C[0], C[1]+18, 'C', it=True) + T(D[0]+6, D[1]+5, 'D', 'start', it=True)
    b += T(A[0]+1, A[1]+32, '54°', size=12) + T(C[0]+30, C[1]-10, '121°', 'start', 12) + T(B[0]+30, B[1]-8, 'x°', 'start', 12)
    b += arc(*C, 18, 0, 125)
    return svg(320, 170, b + NTS(320, 170), 88)

def cylinder(r_lab, h_lab):
    cx, top, bot, rx, ry = 100, 30, 170, 60, 16
    b = f'<ellipse cx="{cx}" cy="{top}" rx="{rx}" ry="{ry}" fill="none" stroke="{INK}" stroke-width="1.6"/>'
    b += L(cx-rx, top, cx-rx, bot) + L(cx+rx, top, cx+rx, bot)
    b += f'<path d="M{cx-rx},{bot} A{rx},{ry} 0 0 0 {cx+rx},{bot}" fill="none" stroke="{INK}" stroke-width="1.6"/>'
    b += f'<path d="M{cx-rx},{bot} A{rx},{ry} 0 0 1 {cx+rx},{bot}" fill="none" stroke="{INK}" stroke-width="1.2" stroke-dasharray="5 4"/>'
    b += L(cx, top, cx+rx, top, 1.2) + f'<circle cx="{cx}" cy="{top}" r="2" fill="{INK}"/>' + T(cx+rx/2, top-6, r_lab, size=12)
    b += T(cx+rx+8, (top+bot)/2, h_lab, 'start', 12)
    return svg(240, 200, b + NTS(240, 200), 60)

# ---------- G1 ----------
def angles_at_point():
    O = (150, 110)
    b = ''
    for a in (0, 90, 230):
        b += L(*O, *at(*O, 95, a))
    b += P([(O[0]+12, O[1]), (O[0]+12, O[1]-12), (O[0], O[1]-12)], 1.2, close=False)
    b += arc(*O, 22, 90, 230) + arc(*O, 30, 230, 360)
    b += T(*at(*O, 46, 160), '140°', size=12) + T(*at(*O, 50, 300), 'x°', size=13)
    return svg(270, 215, b + NTS(270, 215), 72)

SYM_CELLS = [(3, 0), (3, 1), (2, 1), (3, 2), (2, 2), (1, 2), (3, 3), (2, 3), (3, 4), (1, 4), (2, 4), (3, 5)]
def sym_grid(answer=False):
    n, m, s, x0, y0 = 8, 6, 22, 10, 10
    b = ''
    cells = SYM_CELLS + ([(7-c, r) for c, r in SYM_CELLS] if answer else [])
    for c, r in cells:
        fill = '#9fb4d6' if c < 4 else '#f3b2b5'
        b += f'<rect x="{x0+c*s}" y="{y0+r*s}" width="{s}" height="{s}" fill="{fill}"/>'
    for i in range(n+1): b += L(x0+i*s, y0, x0+i*s, y0+m*s, 0.8, c='#888')
    for j in range(m+1): b += L(x0, y0+j*s, x0+n*s, y0+j*s, 0.8, c='#888')
    b += L(x0+4*s, y0-8, x0+4*s, y0+m*s+8, 2, '6 4', c='#c0262d')
    return svg(n*s+20, m*s+20, b, 75)

def tri_para():
    b = P([(20, 140), (150, 140), (95, 40)]) + L(95, 40, 95, 140, 1.1, '4 4') + P([(95, 128), (107, 128), (107, 140)], 1, close=False)
    b += T(85, 158, '10 cm') + T(100, 96, '6 cm', 'start', 12) + T(85, 185, '(a)', bold=True)
    b += P([(200, 140), (320, 140), (350, 60), (230, 60)]) + L(230, 60, 230, 140, 1.1, '4 4') + P([(230, 128), (242, 128), (242, 140)], 1, close=False)
    b += T(260, 158, '9 cm') + T(225, 104, '5 cm', 'end', 12) + T(275, 185, '(b)', bold=True)
    return svg(370, 195, b + NTS(370, 195), 98)

def pictogram():
    days = [('Monday', 3), ('Tuesday', 5), ('Wednesday', 2.5), ('Thursday', 4), ('Friday', 6)]
    def book(x, y, frac=1):
        w = 22*frac
        return f'<rect x="{x}" y="{y}" width="{w:.1f}" height="26" rx="2" fill="#cfd9ea" stroke="{INK}" stroke-width="1.2"/>' + (L(x+4, y+3, x+4, y+23, 1) if frac == 1 else '')
    b = ''
    for i, (d, k) in enumerate(days):
        y = 12 + i*36
        b += T(92, y+18, d, 'end', 12) + L(100, y-4, 100, y+32, 0.8, c='#999')
        for j in range(int(k)): b += book(110 + j*30, y)
        if k % 1: b += book(110 + int(k)*30, y, 0.5)
        b += L(10, y+32, 300, y+32, 0.6, c='#ccc')
    b += book(110, 196) + T(140, 214, '= 4 books', 'start', 12)
    return svg(310, 232, b, 85)

def triangles_g1():
    b = P([(20, 150), (170, 150), (60, 40)]) + T(52, 66, '68°', 'start', 12) + T(42, 143, '47°', 'start', 12) + T(140, 143, 'x°', 'end', 13) + T(95, 180, '(a)', bold=True)
    A, Bq, Cq = (285, 30), (215, 150), (355, 150)
    b += P([A, Bq, Cq]) + tick(*A, *Bq) + tick(*A, *Cq) + T(285, 66, '50°', size=12) + T(240, 143, 'y°', 'start', 13) + T(285, 180, '(b)', bold=True)
    return svg(380, 190, b + NTS(380, 190), 98)

def line_angles_g1():
    O = (160, 120)
    b = L(20, 120, 300, 120) + L(*O, *at(*O, 100, 90)) + L(*at(*O, 120, 35), *at(*O, 110, 215))
    b += P([(O[0]-12, O[1]), (O[0]-12, O[1]-12), (O[0], O[1]-12)], 1.2, close=False)
    b += T(14, 125, 'A', 'end', it=True) + T(306, 125, 'B', 'start', it=True) + T(*at(*O, 110, 90), 'C', it=True)
    b += T(*at(*O, 132, 35), 'D', it=True) + T(*at(*O, 122, 215), 'E', 'end', it=True) + T(O[0]+6, O[1]+18, 'O', 'start', it=True)
    b += arc(*O, 26, 35, 90) + T(*at(*O, 44, 64), 'a°', size=13) + arc(*O, 32, 0, 35) + T(*at(*O, 52, 16), '35°', size=12)
    b += arc(*O, 32, 180, 215) + T(*at(*O, 52, 197), 'b°', size=13)
    return svg(320, 200, b + NTS(320, 200), 88)

def l_shape():
    s = 22
    pts = [(30, 30), (30+5*s, 30), (30+5*s, 30+2*s), (30+8*s, 30+2*s), (30+8*s, 30+6*s), (30, 30+6*s)]
    b = P(pts, fill='#eef3fa')
    b += T(30+4*s, 30+6*s+18, '8 m') + T(22, 30+3*s+5, '6 m', 'end') + T(30+6.5*s, 30+2*s-8, '3 m') + T(30+5*s-8, 30+s+5, '2 m', 'end')
    return svg(250, 205, b + NTS(250, 205), 72)

def cuboid(l_lab, w_lab, h_lab, open_top=False):
    x, y, l, h, dx, dy = 60, 60, 170, 110, 60, -40
    F = [(x, y), (x+l, y), (x+l, y+h), (x, y+h)]
    b = P(F) + L(x, y, x+dx, y+dy) + L(x+l, y, x+l+dx, y+dy) + L(x+dx, y+dy, x+l+dx, y+dy) + L(x+l, y+h, x+l+dx, y+h+dy) + L(x+l+dx, y+dy, x+l+dx, y+h+dy)
    b += L(x, y+h, x+dx, y+h+dy, 1.1, '5 4') + L(x+dx, y+dy, x+dx, y+h+dy, 1.1, '5 4') + L(x+dx, y+h+dy, x+l+dx, y+h+dy, 1.1, '5 4')
    b += T(x+l/2, y+h+18, l_lab) + T(x+l+dx/2+10, y+h+dy/2+20, w_lab, 'start') + T(x-8, y+h/2+5, h_lab, 'end')
    return svg(330, 200, b + NTS(330, 200), 86)

# ---------- Sec 2+ helpers ----------
def right_tri(labels=('A', 'B', 'C'), sides=('', '', ''), angles=None, w=300, h=200, mm=75):
    """Right angle at B (bottom-left). A top-left, C bottom-right. sides = (AB, BC, AC); angles: dict vertex->label"""
    A, Bp, C = (60, 30), (60, 160), (250, 160)
    b = P([A, Bp, C]) + P([(60, 148), (72, 148), (72, 160)], 1.2, close=False)
    b += T(A[0]-8, A[1]+4, labels[0], 'end', it=True) + T(Bp[0]-8, Bp[1]+14, labels[1], 'end', it=True) + T(C[0]+8, C[1]+14, labels[2], 'start', it=True)
    if sides[0]: b += T(50, 100, sides[0], 'end', 12)
    if sides[1]: b += T(155, 178, sides[1], 'middle', 12)
    if sides[2]: b += T(162, 86, sides[2], 'start', 12)
    for v, lab in (angles or {}).items():
        if v == 'C': b += arc(*C, 34, 145, 180) + T(C[0]-50, C[1]-8, lab, 'end', 12)
        if v == 'A': b += arc(*A, 26, 270, 325) + T(A[0]+10, A[1]+44, lab, 'start', 12)
    return svg(w, h, b + NTS(w, h), mm)

def similar_tri(lab=('A', 'D', 'E', 'B', 'C'), sides=None):
    A, D, E, Bq, C = (150, 20), (110, 90), (200, 90), (50, 195), (290, 195)
    b = P([A, Bq, C]) + L(*D, *E)
    for (x, y), t, a in ((A, lab[0], 'middle'), (D, lab[1], 'end'), (E, lab[2], 'start'), (Bq, lab[3], 'end'), (C, lab[4], 'start')):
        b += T(x + (-8 if a == 'end' else 8 if a == 'start' else 0), y + (-6 if t == lab[0] else 14 if y > 150 else 4), t, a, it=True)
    b += chevron(160, 90, 1, 5) + chevron(175, 195, 1, 5)
    for (x, y, t, a) in (sides or []): b += T(x, y, t, a, 12)
    return svg(330, 215, b + NTS(330, 215), 80)

def cone(r_lab, h_lab, slant=None, mm=55):
    cx, top, base, rx, ry = 100, 20, 170, 70, 16
    b = L(cx, top, cx-rx, base) + L(cx, top, cx+rx, base)
    b += f'<path d="M{cx-rx},{base} A{rx},{ry} 0 0 0 {cx+rx},{base}" fill="none" stroke="{INK}" stroke-width="1.6"/>'
    b += f'<path d="M{cx-rx},{base} A{rx},{ry} 0 0 1 {cx+rx},{base}" fill="none" stroke="{INK}" stroke-width="1.1" stroke-dasharray="5 4"/>'
    b += L(cx, top, cx, base, 1.1, '4 4') + L(cx, base, cx+rx, base, 1.1, '4 4') + P([(cx, base-10), (cx+10, base-10), (cx+10, base)], 1, close=False)
    b += T(cx+rx/2, base-6, r_lab, size=12) + T(cx+5, (top+base)/2+20, h_lab, 'start', 12)
    if slant: b += T(cx+rx/2+12, (top+base)/2, slant, 'start', 12)
    return svg(220, 200, b + NTS(220, 200), mm)

def hemisphere(r_lab, mm=50):
    cx, cy, r, ry = 100, 60, 70, 16
    b = f'<ellipse cx="{cx}" cy="{cy}" rx="{r}" ry="{ry}" fill="none" stroke="{INK}" stroke-width="1.6"/>'
    b += f'<path d="M{cx-r},{cy} A{r},{r} 0 0 0 {cx+r},{cy}" fill="none" stroke="{INK}" stroke-width="1.6"/>'
    b += L(cx, cy, cx+r, cy, 1.1) + f'<circle cx="{cx}" cy="{cy}" r="2" fill="{INK}"/>' + T(cx+r/2, cy-6, r_lab, size=12)
    return svg(210, 150, b + NTS(210, 150), mm)

def cone_hemi(r_lab, h_lab, mm=55):
    cx, top, mid, r, ry = 100, 15, 115, 60, 14
    b = L(cx, top, cx-r, mid) + L(cx, top, cx+r, mid)
    b += f'<ellipse cx="{cx}" cy="{mid}" rx="{r}" ry="{ry}" fill="none" stroke="{INK}" stroke-width="1.1" stroke-dasharray="5 4"/>'
    b += f'<path d="M{cx-r},{mid} A{r},{r} 0 0 0 {cx+r},{mid}" fill="none" stroke="{INK}" stroke-width="1.6"/>'
    b += L(cx, top, cx, mid, 1, '4 4') + L(cx, mid, cx+r, mid, 1, '4 4')
    b += T(cx+r/2, mid-5, r_lab, size=12) + T(cx+5, (top+mid)/2+12, h_lab, 'start', 12)
    return svg(210, 200, b + NTS(210, 200), mm)

def path_ne(n_lab, e_lab, pts=('H', 'P', 'Q'), extra=None):
    H, Pp, Qq = (60, 190), (60, 40), (250, 40)
    b = L(*H, *Pp) + L(*Pp, *Qq) + L(*H, *Qq, 1.2, '5 4') + P([(60, 52), (72, 52), (72, 40)], 1.1, close=False)
    b += L(30, 20, 30, 55, 1.2) + P([(25, 28), (30, 18), (35, 28)], 1.2, close=False) + T(30, 14, 'N', size=11, bold=True)
    b += T(H[0]-8, H[1]+4, pts[0], 'end', it=True) + T(Pp[0]-8, Pp[1]-4, pts[1], 'end', it=True) + T(Qq[0]+8, Qq[1]+4, pts[2], 'start', it=True)
    b += T(52, 120, n_lab, 'end', 12) + T(155, 30, e_lab, 'middle', 12)
    if extra:
        (lab, frac) = extra; y = H[1] - (H[1]-Pp[1])*frac
        b += f'<circle cx="60" cy="{y:.1f}" r="2.5" fill="{INK}"/>' + T(68, y+4, lab, 'start', it=True) + L(60, y, *Qq, 1, '2 3')
    return svg(290, 210, b + NTS(290, 210), 72)

def dot_diagram(values, counts, xlab):
    x0, w = 40, 50
    b = L(20, 150, 40 + w*len(values), 150, 1.4)
    for i, (v, c) in enumerate(zip(values, counts)):
        x = x0 + i*w
        b += L(x, 150, x, 156, 1.2) + T(x, 172, str(v), size=12)
        for k in range(c): b += f'<circle cx="{x}" cy="{140 - k*18}" r="6" fill="#1f3c88"/>'
    b += T(x0 + w*(len(values)-1)/2, 194, xlab, size=12)
    return svg(60 + w*len(values), 200, b, 70)

def line_graph(labels, vals, ymin, ymax, step, ylab, xlab, mm=92):
    w, h = 340, 230; x0, y0, x1, y1 = 52, 14, w-16, h-44
    sc = (y1-y0)/(ymax-ymin); n = len(labels); dx = (x1-x0)/(n-1)
    b = ''
    v = ymin
    while v <= ymax + 1e-9:
        y = y1 - (v-ymin)*sc; b += L(x0, y, x1, y, 0.6, c='#ccc') + T(x0-6, y+4, f'{v:g}', 'end', 11); v += step
    pts = [(x0 + i*dx, y1 - (val-ymin)*sc) for i, val in enumerate(vals)]
    b += P(pts, 1.8, close=False, c='#1f3c88') + ''.join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="3.5" fill="#1f3c88"/>' for x, y in pts)
    for i, lab in enumerate(labels): b += T(x0 + i*dx, y1+16, lab, size=11)
    b += L(x0, y0-4, x0, y1, 1.3) + L(x0, y1, x1, y1, 1.3) + T((x0+x1)/2, h-10, xlab, size=12)
    b += f'<text x="14" y="{(y0+y1)/2:.0f}" transform="rotate(-90 14 {(y0+y1)/2:.0f})" text-anchor="middle" font-size="12">{ylab}</text>'
    if ymin: b += T(x0-6, y1+14, '', 'end')
    return svg(w, h, b, mm)

def quarter_circle(r_lab):
    O = (40, 180); r = 140
    b = L(*O, O[0]+r, O[1]) + L(*O, O[0], O[1]-r) + f'<path d="M{O[0]+r},{O[1]} A{r},{r} 0 0 0 {O[0]},{O[1]-r}" fill="none" stroke="{INK}" stroke-width="1.6"/>'
    b += P([(O[0], O[1]-12), (O[0]+12, O[1]-12), (O[0]+12, O[1])], 1.1, close=False) + T(O[0]+r/2, O[1]+16, r_lab, size=12)
    return svg(220, 200, b + NTS(220, 200), 55)

def curve_grid(xmin, xmax, ymin, ymax, xs_mm, ys_mm, fn=None, label=''):
    g = graph_grid(xmin, xmax, ymin, ymax, xs_mm, ys_mm)
    if not fn: return g
    pad_l, pad_t = 10, 6
    X = lambda x: pad_l + (x-xmin)*xs_mm; Yv = lambda y: pad_t + (ymax-y)*ys_mm
    pts = []; n = 120
    for i in range(n+1):
        x = xmin + (xmax-xmin)*i/n; y = fn(x)
        if ymin - 0.01 <= y <= ymax + 0.01: pts.append((X(x), Yv(y)))
    d = ' '.join(f'{x:.2f},{y:.2f}' for x, y in pts)
    extra = f'<polyline points="{d}" fill="none" stroke="#c0262d" stroke-width="0.7"/>' + T(pts[-1][0]-2, pts[-1][1]+5, label, 'end', 4.2, True, c='#c0262d')
    return g.replace('</svg>', extra + '</svg>')

def line_on_grid(xmin, xmax, ymin, ymax, xs_mm, ys_mm, p1, p2, label):
    g = graph_grid(xmin, xmax, ymin, ymax, xs_mm, ys_mm)
    if not p1: return g
    pad_l, pad_t = 10, 6
    X = lambda x: pad_l + (x-xmin)*xs_mm; Yv = lambda y: pad_t + (ymax-y)*ys_mm
    extra = L(X(p1[0]), Yv(p1[1]), X(p2[0]), Yv(p2[1]), 0.7, c='#c0262d') + T(X(p2[0])-2, Yv(p2[1])+5, label, 'end', 4.2, True, c='#c0262d')
    return g.replace('</svg>', extra + '</svg>')

# ---------- Sec 3+ helpers ----------
def tri_gen(V=('A', 'B', 'C'), side_labels=(), ang_labels=(), pts=((60, 170), (270, 170), (120, 30)), mm=78, extra=''):
    """General triangle. side_labels: [(i, j, text, dx, dy)], ang_labels: [(i, text, dx, dy)]"""
    b = P(list(pts)) + extra
    cx = sum(p[0] for p in pts)/3; cy = sum(p[1] for p in pts)/3
    for (x, y), t in zip(pts, V):
        dx, dy = x - cx, y - cy; n = math.hypot(dx, dy)
        b += T(x + dx/n*14, y + dy/n*14 + 4, t, it=True)
    for i, j, t, dx, dy in side_labels:
        b += T((pts[i][0]+pts[j][0])/2 + dx, (pts[i][1]+pts[j][1])/2 + dy, t, size=12)
    for i, t, dx, dy in ang_labels:
        b += T(pts[i][0] + dx, pts[i][1] + dy, t, size=12)
    return svg(330, 200, b + NTS(330, 200), mm)

def sector(r_lab, ang_lab, ang=70, mm=60):
    O = (40, 170); r = 160
    A = at(*O, r, 0); Bq = at(*O, r, ang)
    b = L(*O, *A) + L(*O, *Bq) + f'<path d="M{A[0]:.1f},{A[1]:.1f} A{r},{r} 0 0 0 {Bq[0]:.1f},{Bq[1]:.1f}" fill="none" stroke="{INK}" stroke-width="1.6"/>'
    b += arc(*O, 26, 0, ang) + T(O[0]+34, O[1]-12, ang_lab, 'start', 12) + T(O[0]+r/2, O[1]+16, r_lab, size=12)
    b += T(O[0]-8, O[1]+4, 'O', 'end', it=True) + T(A[0]+6, A[1]+4, 'A', 'start', it=True) + T(Bq[0]+4, Bq[1]-6, 'B', 'start', it=True)
    return svg(230, 195, b + NTS(230, 195), mm)

def circle_semi(mm=62):
    """AB diameter, C on circle, D on the other side (cyclic quadrilateral ABCD... ACBD order)."""
    O = (130, 110); r = 90
    A = at(*O, r, 180); Bq = at(*O, r, 0); C = at(*O, r, 62); D = at(*O, r, 240)
    b = f'<circle cx="{O[0]}" cy="{O[1]}" r="{r}" fill="none" stroke="{INK}" stroke-width="1.6"/>' + L(*A, *Bq) + L(*A, *C) + L(*C, *Bq) + L(*A, *D) + L(*D, *Bq)
    b += f'<circle cx="{O[0]}" cy="{O[1]}" r="2.5" fill="{INK}"/>' + T(O[0], O[1]+16, 'O', it=True)
    b += T(A[0]-8, A[1]+4, 'A', 'end', it=True) + T(Bq[0]+8, Bq[1]+4, 'B', 'start', it=True) + T(C[0]+4, C[1]-8, 'C', 'start', it=True) + T(D[0]-6, D[1]+14, 'D', 'end', it=True)
    b += T(A[0]+38, A[1]-8, '34°', size=12)
    return svg(260, 220, b + NTS(260, 220), mm)

def tangent_fig(mm=62):
    O = (80, 110); r = 55; Tt = at(*O, r, 60)
    # P on tangent at T
    d = (math.cos(math.radians(-30)), -math.sin(math.radians(-30)))
    Pp = (Tt[0] + d[0]*150, Tt[1] + d[1]*150)
    b = f'<circle cx="{O[0]}" cy="{O[1]}" r="{r}" fill="none" stroke="{INK}" stroke-width="1.6"/>' + L(*O, *Tt) + L(Tt[0]-d[0]*40, Tt[1]-d[1]*40, *Pp) + L(*O, *Pp)
    b += f'<circle cx="{O[0]}" cy="{O[1]}" r="2.5" fill="{INK}"/>' + T(O[0]-8, O[1]+4, 'O', 'end', it=True) + T(Tt[0]-4, Tt[1]-8, 'T', 'end', it=True) + T(Pp[0]+6, Pp[1]+4, 'P', 'start', it=True)
    b += T((O[0]+Tt[0])/2-10, (O[1]+Tt[1])/2, '5 cm', 'end', 12) + T((Tt[0]+Pp[0])/2+4, (Tt[1]+Pp[1])/2-8, '12 cm', 'start', 12)
    return svg(290, 200, b + NTS(290, 200), mm)

def two_tangents(mm=62):
    O = (90, 110); r = 60; Tp = (280, 110)
    dist = Tp[0]-O[0]; a = math.degrees(math.acos(r/dist))
    A = at(*O, r, a); Bq = at(*O, r, -a)
    b = f'<circle cx="{O[0]}" cy="{O[1]}" r="{r}" fill="none" stroke="{INK}" stroke-width="1.6"/>' + L(*A, *Tp) + L(*Bq, *Tp) + L(*O, *A, 1.2) + L(*O, *Bq, 1.2)
    C = at(*O, r, 180)
    b += L(*A, *C, 1.2) + L(*Bq, *C, 1.2)
    b += f'<circle cx="{O[0]}" cy="{O[1]}" r="2.5" fill="{INK}"/>' + T(O[0]+10, O[1]+4, 'O', 'start', it=True) + T(A[0], A[1]-8, 'A', it=True) + T(Bq[0], Bq[1]+18, 'B', it=True) + T(Tp[0]+8, Tp[1]+4, 'T', 'start', it=True) + T(C[0]-8, C[1]+4, 'C', 'end', it=True)
    b += T(Tp[0]-34, Tp[1]+4, '50°', 'middle', 12)
    return svg(310, 220, b + NTS(310, 220), 72)

def bearings_fig(mm=78, b1=70, b2=160, l1='120 m', l2='85 m', n1=150, n2=106, names=('A', 'B', 'C')):
    A = (60, 170); Bp = at(*A, n1, 90-b1); C = at(*Bp, n2, 90-b2)
    b = L(*A, *Bp) + L(*Bp, *C) + L(*A, *C, 1.2, '5 4')
    for p in (A, Bp):
        b += L(p[0], p[1], p[0], p[1]-50, 1) + P([(p[0]-4, p[1]-42), (p[0], p[1]-52), (p[0]+4, p[1]-42)], 1, close=False) + T(p[0], p[1]-56, 'N', size=10, bold=True)
    b += T(A[0]-8, A[1]+4, names[0], 'end', it=True) + T(Bp[0]+8, Bp[1]-2, names[1], 'start', it=True) + T(C[0]+8, C[1]+6, names[2], 'start', it=True)
    b += T((A[0]+Bp[0])/2+6, (A[1]+Bp[1])/2+18, l1, 'start', 12) + T((Bp[0]+C[0])/2+8, (Bp[1]+C[1])/2, l2, 'start', 12)
    b += T(A[0]+16, A[1]-30, f'{b1:03d}°', 'start', 11) + T(Bp[0]+14, Bp[1]-24, f'{b2:03d}°', 'start', 11)
    return svg(330, 240, b + NTS(330, 240), mm)

def travel_graph(pts, xticks, ymax, ystep, xlab='Time', ylab='Distance from home (km)', mm=100):
    """pts: list of (hours from start, km). xticks: list of (hours, label)"""
    w, h = 360, 240; x0, y0, x1, y1 = 54, 14, w-14, h-44
    xmax = xticks[-1][0]; sx = (x1-x0)/xmax; sy = (y1-y0)/ymax
    b = ''
    v = 0
    while v <= ymax + 1e-9:
        y = y1 - v*sy; b += L(x0, y, x1, y, 0.6, c='#ccc') + T(x0-6, y+4, f'{v:g}', 'end', 11); v += ystep
    for hx, lab in xticks:
        x = x0 + hx*sx; b += L(x, y0, x, y1, 0.6, c='#e3e3e3') + T(x, y1+16, lab, size=10.5)
    b += P([(x0 + px*sx, y1 - py*sy) for px, py in pts], 2, close=False, c='#1f3c88')
    b += L(x0, y0-4, x0, y1, 1.3) + L(x0, y1, x1, y1, 1.3) + T((x0+x1)/2, h-10, xlab, size=12)
    b += f'<text x="14" y="{(y0+y1)/2:.0f}" transform="rotate(-90 14 {(y0+y1)/2:.0f})" text-anchor="middle" font-size="12">{ylab}</text>'
    return svg(w, h, b, mm)

def hourglass(mm=70):
    A, Bq, C, D, E = (40, 30), (40, 120), (130, 85), (260, 30), (260, 170)
    # AB parallel DE (both vertical), lines A-C-E and B-C-D
    b = L(*A, *Bq) + L(*D, *E) + L(*A, *E) + L(*Bq, *D) + chevron(40, 70, 1, 5).replace('points', 'transform="rotate(90 40 70)" points') + chevron(260, 100, 1, 5).replace('points', 'transform="rotate(90 260 100)" points')
    b += T(A[0]-8, A[1]+4, 'A', 'end', it=True) + T(Bq[0]-8, Bq[1]+4, 'B', 'end', it=True) + T(C[0], C[1]+20, 'C', it=True) + T(D[0]+8, D[1]+4, 'D', 'start', it=True) + T(E[0]+8, E[1]+4, 'E', 'start', it=True)
    b += T(80, 44, '6 cm', size=12) + T(200, 118, '9 cm', size=12) + T(28, 80, '8 cm', 'end', 12)
    return svg(310, 190, b + NTS(310, 190), mm)

def altitude_tri(mm=72):
    A, Bq, D, C = (120, 25), (40, 170), (120, 170), (260, 170)
    b = P([A, Bq, C]) + L(*A, *D, 1.3) + P([(120, 158), (132, 158), (132, 170)], 1.1, close=False)
    b += T(A[0], A[1]-8, 'A', it=True) + T(Bq[0]-8, Bq[1]+4, 'B', 'end', it=True) + T(D[0], D[1]+18, 'D', it=True) + T(C[0]+8, C[1]+4, 'C', 'start', it=True)
    b += T(70, 92, '13 cm', 'end', 12) + T(126, 100, '12 cm', 'start', 12) + T(190, 188, '9 cm', size=12)
    return svg(300, 200, b + NTS(300, 200), mm)

def trig_axes(fn=None, ymin=-3, ymax=5, mm=110, label=''):
    w, h = 400, 260; x0, x1 = 50, 380; yz = lambda v: 20 + (ymax - v) * (h - 50) / (ymax - ymin)
    sx = (x1 - x0) / 180
    b = ''
    for v in range(ymin, ymax + 1):
        b += L(x0, yz(v), x1, yz(v), 0.5, c='#e3e3e3') + T(x0 - 6, yz(v) + 4, str(v).replace('-', '−'), 'end', 11)
    for d in range(0, 181, 15):
        b += L(x0 + d*sx, yz(ymax), x0 + d*sx, yz(ymin), 0.5, c='#e3e3e3')
        if d % 45 == 0: b += T(x0 + d*sx, yz(0) + 16, f'{d}°', size=11)
    b += L(x0, yz(0), x1 + 6, yz(0), 1.3) + L(x0, yz(ymin), x0, yz(ymax) - 6, 1.3) + T(x1 + 10, yz(0) + 4, 'x', 'start', 13, True) + T(x0, yz(ymax) - 10, 'y', size=13, it=True)
    if fn:
        pts = [(x0 + d*sx, yz(fn(d))) for d in [i*0.5 for i in range(361)]]
        b += P(pts, 1.8, close=False, c='#c0262d') + T(x1 - 4, yz(ymax) + 14, label, 'end', 12, True, c='#c0262d')
    return svg(w, h, b, mm)

# ---------- Sec 4 helpers ----------
def cyclic_quad(labels=('A', 'B', 'C', 'D'), angs=(115, 200, 300, 40), notes=(), centre=True, chords=(), mm=62):
    O = (130, 110); r = 90
    pts = [at(*O, r, a) for a in angs]
    b = f'<circle cx="{O[0]}" cy="{O[1]}" r="{r}" fill="none" stroke="{INK}" stroke-width="1.6"/>' + P(pts)
    for i, j in chords: b += L(*pts[i], *pts[j], 1.3)
    if centre: b += f'<circle cx="{O[0]}" cy="{O[1]}" r="2.5" fill="{INK}"/>' + T(O[0]+8, O[1]+4, 'O', 'start', it=True)
    for (x, y), t, a in zip(pts, labels, angs):
        lx, ly = at(*O, r+14, a); b += T(lx, ly+4, t, it=True)
    for i, t, dx, dy in notes: b += T(pts[i][0]+dx, pts[i][1]+dy, t, size=12)
    return svg(260, 225, b + NTS(260, 225), mm)

def parallelogram_vec(mm=80):
    O, A, Bq, C = (40, 160), (230, 160), (290, 50), (100, 50)
    M = ((A[0]+Bq[0])/2, (A[1]+Bq[1])/2)
    b = P([O, A, Bq, C]) + L(*O, *Bq, 1.1, '5 4') + L(*C, *M, 1.1, '5 4')
    b += T(O[0]-8, O[1]+6, 'O', 'end', it=True) + T(A[0]+8, A[1]+6, 'A', 'start', it=True) + T(Bq[0]+8, Bq[1], 'B', 'start', it=True) + T(C[0]-8, C[1], 'C', 'end', it=True) + T(M[0]+8, M[1]+4, 'M', 'start', it=True)
    b += T((O[0]+A[0])/2, O[1]+18, '<tspan font-weight="700">a</tspan>', size=13) + T((O[0]+C[0])/2-12, (O[1]+C[1])/2, '<tspan font-weight="700">c</tspan>', 'end', 13)
    return svg(330, 190, b + NTS(330, 190), mm)

def triangle_vec(mm=80):
    O, A, Bq = (40, 170), (190, 170), (120, 30)
    Pp = (A[0] + (Bq[0]-A[0])/3, A[1] + (Bq[1]-A[1])/3); Qq = ((O[0]+Bq[0])/2, (O[1]+Bq[1])/2); R = (O[0] + 2*(A[0]-O[0]), O[1])
    b = P([O, A, Bq]) + L(*A, *R, 1.2) + L(*Qq, *R, 1.1, '5 4')
    for (x, y), t, dx, dy in ((O, 'O', -8, 6), (A, 'A', 0, 18), (Bq, 'B', 0, -8), (Pp, 'P', 10, 0), (Qq, 'Q', -10, 0), (R, 'R', 8, 6)):
        b += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="2.5" fill="{INK}"/>' + T(x+dx, y+dy, t, 'end' if dx < 0 else ('start' if dx > 0 else 'middle'), it=True)
    b += T((O[0]+A[0])/2, O[1]+18, '<tspan font-weight="700">a</tspan>', size=13) + T((O[0]+Bq[0])/2-16, (O[1]+Bq[1])/2+20, '<tspan font-weight="700">b</tspan>', 'end', 13)
    return svg(360, 200, b + NTS(360, 200), mm)

def tangent_secant(mm=66):
    O = (110, 115); r = 75
    A = at(*O, r, 90); Bq = at(*O, r, 160); C = at(*O, r, 290)
    # tangent at A, meets line CB extended at T
    tx, ty = -math.sin(math.radians(90)), -math.cos(math.radians(90))  # tangent direction in svg coords
    import itertools
    # line through C and B: C + s(B - C)
    dxl, dyl = Bq[0]-C[0], Bq[1]-C[1]
    # solve A + u*(tx,ty) = C + s*(dxl,dyl)
    det = tx*(-dyl) - ty*(-dxl)
    u = ((C[0]-A[0])*(-dyl) - (C[1]-A[1])*(-dxl)) / det
    Tp = (A[0]+u*tx, A[1]+u*ty)
    b = f'<circle cx="{O[0]}" cy="{O[1]}" r="{r}" fill="none" stroke="{INK}" stroke-width="1.6"/>' + L(*A, *Tp) + L(*C, *Tp) + L(*A, *Bq, 1.3) + L(*A, *C, 1.3)
    for (x, y), t, dx, dy in ((A, 'A', 0, -8), (Bq, 'B', -6, 16), (C, 'C', 10, 8), (Tp, 'T', -8, 4)):
        b += T(x+dx, y+dy, t, 'end' if dx < 0 else ('start' if dx > 0 else 'middle'), it=True)
    xs = [p[0] for p in (A, Bq, C, Tp)] + [O[0]-r, O[0]+r]; ys = [p[1] for p in (A, Bq, C, Tp)] + [O[1]-r, O[1]+r]
    ox, oy = min(xs) - 30, min(ys) - 30; w, h = max(xs) - ox + 30, max(ys) - oy + 30
    return f'<svg class="fig" viewBox="{ox:.0f} {oy:.0f} {w:.0f} {h+16:.0f}" width="{mm}mm" xmlns="http://www.w3.org/2000/svg" font-family="Inter, DejaVu Sans, sans-serif" font-size="13">{b}<text x="{ox+w-4:.0f}" y="{oy+h+10:.0f}" text-anchor="end" font-size="10" fill="#555">Diagram not drawn to scale</text></svg>'

def lin_grid(xmin, xmax, xstep, ymin, ymax, ystep, w_mm, h_mm, xname, yname, line=None, label=''):
    pad_l, pad_t = 14, 6
    sx = w_mm/(xmax-xmin); sy = h_mm/(ymax-ymin)
    X = lambda x: pad_l + (x-xmin)*sx; Yv = lambda y: pad_t + (ymax-y)*sy
    b = ''
    for i in range(0, int(round(w_mm))+1, 2):
        b += L(pad_l+i, pad_t, pad_l+i, pad_t+h_mm, 0.35 if i % 10 else 0.6, c='#7a9cc6' if i % 10 else '#3d6aa6')
    for j in range(0, int(round(h_mm))+1, 2):
        b += L(pad_l, pad_t+j, pad_l+w_mm, pad_t+j, 0.35 if j % 10 else 0.6, c='#7a9cc6' if j % 10 else '#3d6aa6')
    b += L(X(xmin), Yv(max(ymin, 0)), X(xmax)+3, Yv(max(ymin, 0)), 0.9) + L(X(xmin), Yv(ymin), X(xmin), Yv(ymax)-3, 0.9)
    v = xmin
    while v <= xmax + 1e-9:
        b += T(X(v), Yv(max(ymin, 0))+5, f'{v:g}', 'middle', 3.4); v += xstep
    v = ymin
    while v <= ymax + 1e-9:
        b += T(X(xmin)-1.8, Yv(v)+1.2, f'{v:g}', 'end', 3.4); v += ystep
    b += T(X(xmax)+4, Yv(max(ymin, 0))+1.5, xname, 'start', 4.2, True) + T(X(xmin)+2, Yv(ymax)-2, yname, 'start', 4.2, True)
    if line:
        (x1, y1), (x2, y2) = line
        b += L(X(x1), Yv(y1), X(x2), Yv(y2), 0.7, c='#c0262d') + T(X(x2)-2, Yv(y2)+5, label, 'end', 4, True, c='#c0262d')
    W = w_mm + pad_l + 16
    return svg(W, h_mm + pad_t + 10, b, W, 'fig grid')

# ---------- English visual texts ----------
def poster(w, h, bg, parts, mm=150):
    """parts: list of raw SVG strings (text, shapes) drawn on a rounded background"""
    b = f'<rect x="2" y="2" width="{w-4}" height="{h-4}" rx="14" fill="{bg}" stroke="#111" stroke-width="2"/>' + ''.join(parts)
    return f'<svg class="fig" viewBox="0 0 {w} {h}" width="{mm}mm" xmlns="http://www.w3.org/2000/svg" font-family="Inter, DejaVu Sans, sans-serif">{b}</svg>'
def tx(x, y, s, size=16, fill='#111', anchor='middle', weight=400, style=''):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-size="{size}" fill="{fill}" font-weight="{weight}" {style}>{s}</text>'
def book(x, y, c, w=26, h=36, r=0):
    return f'<g transform="rotate({r} {x+w/2} {y+h/2})"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="{c}" stroke="#111" stroke-width="1.5"/><line x1="{x+5}" y1="{y+3}" x2="{x+5}" y2="{y+h-3}" stroke="#111" stroke-width="1.2"/></g>'
