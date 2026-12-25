# Hero for /guides/best-adblock-recovery-solutions/: a locked gate with no fence, and three keys.
# DS imagery recipe: true isometric, 1.5px ink line, warm grey faces, light from the top-left, one accent (blue).
# Run: python3 figures/guides/adblock-gate.py  ->  public/guides/best-adblock-recovery-solutions/hero.svg
import math, pathlib
TOP, LEFT, RIGHT, INK, PAPER = "#fdfdf8", "#d3d1cb", "#e6e4dc", "#16140f", "#f5f5ee"
BLUE, BLUE_D, BLUE_L = "#1B4DFF", "#0B1F7A", "#638EFE"
C, S = math.cos(math.radians(30)), .5
out = []
def P(x, y, z=0): return (800 + (x - y) * C, 470 + (x + y) * S - z)
def poly(pts, fill, w=1.5):
    out.append(f'<polygon points="{" ".join(f"{a:.1f},{b:.1f}" for a, b in pts)}" fill="{fill}" stroke="{INK}" stroke-width="{w}" stroke-linejoin="round"/>')
def box(x, y, z, dx, dy, dz, top=TOP, left=LEFT, right=RIGHT):
    X, Y, Z = x + dx, y + dy, z + dz
    poly([P(x, Y, z), P(X, Y, z), P(X, Y, Z), P(x, Y, Z)], left)
    poly([P(X, y, z), P(X, Y, z), P(X, Y, Z), P(X, y, Z)], right)
    poly([P(x, y, Z), P(X, y, Z), P(X, Y, Z), P(x, Y, Z)], top)
def prism(plan, z, h, hole=None):
    # Extruded plan polygon lying flat: visible sides back to front, then the top. `hole` = (cx, cy, r).
    n = len(plan); area = sum(plan[i][0]*plan[(i+1)%n][1]-plan[(i+1)%n][0]*plan[i][1] for i in range(n))
    if area < 0: plan = plan[::-1]
    faces = []
    for i in range(n):
        (a, b), (c, d) = plan[i], plan[(i+1) % n]
        nx, ny = d - b, a - c  # outward normal, counter-clockwise plan
        if nx + ny > 1e-6: faces.append((a + b + c + d, [P(a, b, z), P(c, d, z), P(c, d, z+h), P(a, b, z+h)], RIGHT if nx > ny else LEFT))
    smooth = n > 40
    for _, pts, fill in sorted(faces, key=lambda f: f[0]): out.append(f'<polygon points="{" ".join(f"{a:.1f},{b:.1f}" for a, b in pts)}" fill="{fill}" stroke="{fill if smooth else INK}" stroke-width="1"/>')
    base = [P(a, b, z) for a, b in plan]; top = [P(a, b, z+h) for a, b in plan]
    # Lower silhouette of the front edge.
    front = [p for (a, b), p in zip(plan, base)]
    for i in range(n):
        (a, b), (c, d) = plan[i], plan[(i+1) % n]
        if (d - b) + (a - c) > 1e-6: out.append(f'<path d="M{front[i][0]:.1f} {front[i][1]:.1f}L{front[(i+1)%n][0]:.1f} {front[(i+1)%n][1]:.1f}" stroke="{INK}" stroke-width="1.5" stroke-linecap="round"/>')
    path = lambda q: "M" + "L".join(f"{a:.1f} {b:.1f}" for a, b in q) + "Z"
    if hole:
        cx, cy, r = hole; ring = [(cx + r*math.cos(t*math.tau/48), cy + r*math.sin(t*math.tau/48)) for t in range(48)]
        out.append(f'<path d="{path(top)}{path([P(a, b, z+h) for a, b in ring])}" fill="{TOP}" fill-rule="evenodd" stroke="{INK}" stroke-width="1.5" stroke-linejoin="round"/>')
    else: poly(top, TOP)
def key(x, y, length, r, teeth, square=False):
    # Bow at (x, y), shaft running towards +y; teeth stick out towards +x.
    w = 7; a0 = math.asin(w / r)
    if square: bow = [(x - w, y + r), (x - r, y + r), (x - r, y - r), (x + r, y - r), (x + r, y + r), (x + w, y + r)]
    else: bow = [(x + r*math.sin(t), y + r*math.cos(t)) for t in [-(a0 + i*(math.tau - 2*a0)/44) for i in range(45)]]
    end = y + r + length
    right = [(x + w, end)]
    for off, depth, wide in teeth: right += [(x + w, end - off), (x + w + depth, end - off), (x + w + depth, end - off - wide), (x + w, end - off - wide)]
    prism(bow + list(reversed(right)) + [(x - w, end)], 14, 11, (x, y, r * .5))
box(-330, -230, 0, 660, 500, 14)                                  # plinth
G = -90                                                            # the gate stands along x at y = G
box(-120, G - 22, 14, 38, 44, 250)                                 # left post
box(-82, G - 9, 14, 164, 18, 205, BLUE, BLUE_D, BLUE_L)            # door, the accent
box(82, G - 22, 14, 38, 44, 250)                                   # right post
box(-136, G - 30, 264, 272, 60, 22)                                # lintel
fy = G + 9                                                         # door front face: plate and keyhole
poly([P(38, fy, 95), P(66, fy, 95), P(66, fy, 145), P(38, fy, 145)], TOP)
hole = [P(52 + 6*math.cos(t*math.tau/24), fy, 127 + 6*math.sin(t*math.tau/24)) for t in range(24)]
poly(hole, INK, .5); poly([P(50, fy, 124), P(54, fy, 124), P(56, fy, 107), P(48, fy, 107)], INK, .5)
key(-190, 60, 118, 34, [(6, 18, 12), (28, 12, 12), (50, 18, 10)])
key(-10, 60, 118, 32, [(6, 22, 34)], square=True)
key(170, 60, 118, 34, [(6, 12, 9), (22, 20, 9), (38, 12, 9), (54, 20, 9)])
box(-300, -190, 14, 60, 34, 5); box(-300, -190, 19, 60, 34, 5)     # two sheets of paper: the filter lists, unread
svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900"><rect width="1600" height="900" fill="{PAPER}"/><g transform="translate(800 492) scale(1.06) translate(-800 -452)" fill="none">{"".join(out)}</g></svg>'
dest = pathlib.Path(__file__).parents[2] / "public/guides/best-adblock-recovery-solutions/hero.svg"
dest.write_text(svg); print(dest, len(svg))
