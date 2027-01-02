# The 6-panel picture stories used in the Chinese practice papers (panel 6 is always a question mark).
import comic as C
from comic import fig, INK
G = 140

# ---------------- bus: giving up a seat (P5) ----------------
def bus_bg(door_open=False):
    s = f'<path d="M0 8 H200" stroke="{INK}" stroke-width="2"/>'
    for x in (8, 72, 136):
        s += f'<rect x="{x}" y="16" width="56" height="42" rx="5" fill="#fff" stroke="{INK}" stroke-width="1.5"/>'
        s += f'<path d="M{x + 6} 58 v-20 h12 v20 M{x + 24} 58 v-30 h14 v30 M{x + 42} 58 v-14 h9 v14" stroke="#777" stroke-width=".9" fill="none"/>'
    for x in (30, 95, 160):
        s += f'<path d="M{x} 8 v8" stroke="{INK}" stroke-width="1.3"/><path d="M{x - 3} 16 h6 l-3 6 z" fill="#fff" stroke="{INK}" stroke-width="1.2"/>'
    s += f'<path d="M0 {G} H200" stroke="{INK}" stroke-width="2"/><path d="M0 {G + 4} H200" stroke="{INK}" stroke-width=".8"/>'
    if door_open:
        s += f'<rect x="172" y="12" width="26" height="128" fill="#fff" stroke="{INK}" stroke-width="1.6"/><path d="M176 20 v116" stroke="{INK}" stroke-width=".8"/><text x="185" y="32" font-size="7" text-anchor="middle">门</text>'
    return s
def seat(x):
    return (f'<rect x="{x - 19}" y="84" width="7" height="40" rx="2.5" fill="#fff" stroke="{INK}" stroke-width="1.4"/>'
            f'<rect x="{x - 16}" y="117" width="32" height="7" rx="2.5" fill="#fff" stroke="{INK}" stroke-width="1.4"/>'
            f'<path d="M{x} 124 V{G}" stroke="{INK}" stroke-width="2.4"/>')

def bus_panels():
    P = []
    i = {}
    b = bus_bg() + seat(45) + seat(118)
    b += fig(45, 118, 1, 'boy', 'sit', 'phone', 'happy', info=i) + C.phone(i['hf'][0] + 1, i['hf'][1] - 3)
    b += fig(118, 118, 1, 'woman', 'sit', 'lap', 'smile')
    b += C.schoolbag_ground(14, G)
    P.append(b)
    i = {}
    b = bus_bg(door_open=True) + seat(40) + seat(100)
    b += fig(40, 118, 1, 'boy', 'sit', 'phone', 'think', info=i) + C.phone(i['hf'][0] + 1, i['hf'][1] - 3)
    b += fig(100, 118, 1, 'woman', 'sit', 'lap', 'sleep') + C.marks(110, 58, 'zzz')
    g = {}
    b += fig(164, G, -1, 'granny', 'stand', 'heavy', 'worried', info=g, s=1.35)
    b += C.shopbag(g['hb'][0] - 2, g['hb'][1]) + C.shopbag(g['hf'][0] - 3, g['hf'][1] + 1)
    P.append(b)
    i = {}
    b = bus_bg() + seat(40) + seat(100)
    b += fig(40, 118, 1, 'boy', 'sit', 'phone', 'surprised', info=i) + C.phone(i['hf'][0] + 1, i['hf'][1] - 3) + C.marks(i['head'][0], i['top'] - 6, '!')
    b += fig(100, 118, 1, 'woman', 'sit', 'lap', 'surprised')
    b += fig(170, G, -1, 'granny', ((-25, -10), (35, 10)), ((150, 200), (125, 150)), 'surprised', lean=24, s=1.35)
    b += C.shopbag(186, 122, False) + C.orange(140, 136) + C.orange(130, 137) + C.orange(150, 137)
    b += C.speed(198, 70, 3, 1, 14) + '<text x="150" y="44" font-size="12" font-weight="800" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="4">吱——！</text>'
    P.append(b)
    i = {}
    b = bus_bg() + seat(38)
    b += C.schoolbag_ground(10, G)
    b += fig(84, G, 1, 'boy', 'stand', 'offer', 'smile', info=i)
    b += fig(150, G, -1, 'granny', 'stand', 'down', 'surprised', s=1.35)
    b += C.shopbag(178, 122) + C.orange(120, 137)
    b += C.bubble(75, 28, 66, 18, '婆婆，请坐！', 9.5, tail=(84, 48))
    P.append(b)
    i = {}
    b = bus_bg() + seat(45)
    b += fig(45, 118, 1, 'granny', 'sit', 'lap', 'happy', s=1.3)
    b += C.shopbag(75, 102)
    b += fig(118, G, -1, 'boy', 'stand', 'give', 'happy', info=i) + C.orange(i['hf'][0] - 3, i['hf'][1] - 2)
    b += C.bubble(52, 30, 50, 18, '谢谢你！', 9.5, tail=(52, 52))
    b += fig(178, G, -1, 'man', 'stand', 'down', 'smile')
    P.append(b)
    return C.grid(P)

# ---------------- park: a lost wallet (PSLE) ----------------
def park_bg(tree_x=28, bench_x=None):
    s = f'<path d="M0 {G} H200" stroke="{INK}" stroke-width="1.6"/><path d="M0 {G + 5} q40 -3 80 0 t120 0" stroke="{INK}" stroke-width=".8" fill="none"/>'
    s += f'<circle cx="182" cy="20" r="8" fill="#fff" stroke="{INK}" stroke-width="1.2"/>' + ''.join(f'<path d="M{182 + 12 * a} {20 + 12 * b} l{3 * a} {3 * b}" stroke="{INK}" stroke-width="1"/>' for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1), (.7, .7), (-.7, .7), (.7, -.7), (-.7, -.7)))
    s += C.tree(tree_x, G)
    if bench_x is not None:
        s += C.bench(bench_x, G)
    return s
def npp_bg():
    s = f'<path d="M0 {G} H200" stroke="{INK}" stroke-width="1.6"/>'
    s += f'<rect x="96" y="10" width="98" height="26" fill="#fff" stroke="{INK}" stroke-width="1.6"/><text x="145" y="25" font-size="12" font-weight="800" text-anchor="middle">邻里警岗</text><text x="145" y="33" font-size="5.2" text-anchor="middle">NEIGHBOURHOOD POLICE POST</text>'
    s += f'<rect x="8" y="14" width="40" height="30" fill="#fff" stroke="{INK}" stroke-width="1.2"/><path d="M14 22 h28 M14 28 h22 M14 34 h26" stroke="{INK}" stroke-width=".9"/>'
    s += f'<rect x="8" y="50" width="28" height="90" fill="#fff" stroke="{INK}" stroke-width="1.4"/><circle cx="31" cy="96" r="1.6" fill="{INK}"/>'
    return s
def counter():
    return (f'<rect x="112" y="96" width="88" height="44" fill="#fff" stroke="{INK}" stroke-width="1.6"/><rect x="108" y="92" width="92" height="6" fill="#fff" stroke="{INK}" stroke-width="1.4"/>'
            f'<path d="M120 106 h70 M120 116 h70 M120 126 h70" stroke="{INK}" stroke-width=".7"/>')

def wallet_panels():
    P = []
    i = {}
    b = park_bg(28, 124) + C.wallet(150, G - 4)
    b += fig(82, G, 1, 'boy', 'walk', 'swing', 'surprised', bag=True, info=i) + C.marks(i['head'][0] + 2, i['top'] - 6, '!')
    b += f'<path d="M{i["head"][0] + 10:.0f} {i["head"][1] + 2:.0f} L146 {G - 8}" stroke="{INK}" stroke-width="1" stroke-dasharray="3 3"/>'
    P.append(b)
    i = {}
    b = park_bg(176, 40) + C.schoolbag_ground(28, G - 14)
    b += fig(78, 125, 1, 'boy', 'sit', 'hold', 'surprised', info=i) + C.wallet(i['hf'][0] + 2, i['hf'][1] - 2, 0, True)
    b += C.marks(i['head'][0], i['top'] - 6, '!')
    b += '<rect x="120" y="18" width="44" height="26" rx="3" fill="#fff" stroke="#111" stroke-width="1.3"/><text x="142" y="30" font-size="7" text-anchor="middle">现金 $300</text><text x="142" y="40" font-size="6.5" text-anchor="middle">+ 身份证</text>'
    b += f'<path d="M{i["hf"][0] + 6:.0f} {i["hf"][1] - 14:.0f} L124 44" stroke="{INK}" stroke-width="1" stroke-dasharray="2 2"/>'
    P.append(b)
    i = {}
    b = park_bg(176)
    b += fig(70, G, 1, 'boy', 'stand', ((165, 235), (20, 75)), 'worried', bag=False, info=i)
    b += C.wallet(i['hf'][0] + 3, i['hf'][1] - 2, -10)
    inner = ('<rect x="102" y="20" width="24" height="15" rx="4" fill="#fff" stroke="#111" stroke-width="1.2"/><circle cx="108" cy="27.5" r="2.2" fill="#111"/><circle cx="120" cy="26" r="1.2" fill="#111"/><circle cx="122" cy="29.5" r="1.2" fill="#111"/>'
             '<text x="114" y="46" font-size="6.5" text-anchor="middle">新游戏机？</text><path d="M134 14 v38" stroke="#111" stroke-width=".8" stroke-dasharray="2 2"/>'
             + fig(152, 52, -1, 'granny', 'walk', ((40, 70), (50, 80)), 'worried', s=.5) + '<text x="162" y="24" font-size="9" font-weight="800">?</text>')
    b += C.thought(128, 34, 76, 46, inner, (i['head'][0] + 8, i['top']))
    P.append(b)
    i = {}; o = {}
    b = npp_bg() + fig(150, G, -1, 'officer', 'stand', 'give', 'smile', info=o) + counter()
    b += fig(84, G, 1, 'boy', 'stand', 'give', 'smile', bag=True, info=i) + C.wallet(i['hf'][0] + 4, i['hf'][1] - 1)
    b += C.bubble(70, 58, 70, 16, '我捡到一个钱包。', 7.5, tail=(84, 74))
    P.append(b)
    i = {}; o = {}
    b = npp_bg() + fig(160, G, -1, 'officer', 'stand', ((10, 20), (95, 125)), 'smile', info=o) + counter()
    b += fig(104, G, -1, 'boy', 'stand', 'down', 'smile', bag=True) + C.wallet(o['hf'][0] - 3, o['hf'][1] - 3)
    b += fig(48, G, 1, 'granny', 'walk', ((45, 70), (55, 85)), 'worried', lean=16, s=1.35)
    b += C.speed(18, 82, 3, 1, 10) + C.bubble(54, 34, 58, 16, '我的钱包……', 8, tail=(52, 50))
    P.append(b)
    return C.grid(P)
