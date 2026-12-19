#!/usr/bin/env python3
"""Renderiza um CLD / system map no estilo Fluxo Íntegro a partir de um JSON.

Uso:
  python3 render_cld.py entrada.json saida.png [--paleta branco|verde|cinza] [--svg saida.svg] [--zoom 2]

O script valida a geometria antes de desenhar e para com erro se encontrar:
  - nós sobrepostos ou fora do canvas;
  - rótulo mais largo que o nó;
  - ligação atravessando um nó que não é origem nem destino;
  - selo de laço sobre um nó.
Fundo sempre branco.
"""
import json, math, subprocess, sys, argparse

PAL = {
    # Padrão do POLIS (família Muse): fluxo majoritariamente branco, cor só de acento.
    "branco": dict(n0="#FFFFFF", n1="#FAFAFA", ntext="#111112", c0="#FFFFFF", c1="#FCFCFC",
                   r0="#FFFFFF", r1="#F7F7F7", arrow="#111112", o0="#1F6FCC", o1="#005AC0",
                   otext="#FCFCFC", sh="#111112", edge="#DADADB"),
    "verde": dict(n0="#CDF0C8", n1="#8CD887", ntext="#1D3A21", c0="#9FDF99", c1="#7DD077",
                  r0="#C2EEBD", r1="#6CC867", arrow="#2E5B32", o0="#5DBB63", o1="#2F8A3B",
                  otext="#FFFFFF", sh="#3B7A3F"),
    "cinza": dict(n0="#FFFFFF", n1="#E2E6DF", ntext="#1A2B2E", c0="#E3E7E0", c1="#D3D8CF",
                  r0="#EAEDE7", r1="#C9CFC5", arrow="#4C5B4E", o0="#4E9C9E", o1="#245E60",
                  otext="#FFFFFF", sh="#6B7568"),
}
ACCENT = ["#3E9E47", "#7A62C9", "#C98A2E", "#3C86C4", "#C9603F", "#B0467A", "#2F8F8A", "#6B7A2E"]
# Acento da paleta branco: só a rampa azul Muse + tinta (sem novos matizes).
ACCENT_BRANCO = ["#005AC0", "#111112", "#4A8BDB", "#7A7A80"]
BG = "#FFFFFF"
NH, CW, RW, RX = 64, 40, 64, 22   # altura do nó, largura da ligação, largura do anel, raio do nó
FONT = "Inter"

def text_w(s, size=20):
    """Estimativa de largura (Inter 600). Margem conservadora."""
    return sum(0.58 if c not in "il.,:;'| " else 0.30 for c in s) * size

def seg_hits_rect(p, q, r, pad):
    x0, y0, x1, y1 = r[0]-pad, r[1]-pad, r[2]+pad, r[3]+pad
    if p[0] == q[0]:
        a, b = sorted((p[1], q[1]))
        return x0 < p[0] < x1 and a < y1 and b > y0
    if p[1] == q[1]:
        a, b = sorted((p[0], q[0]))
        return y0 < p[1] < y1 and a < x1 and b > x0
    raise ValueError(f"ligação não ortogonal: {p}->{q}")

def validate(D):
    errs = []
    W, H = D["width"], D["height"]
    nodes = {n["id"]: n for n in D["nodes"]}
    rect = {}
    for n in D["nodes"]:
        w = n["w"]; x, y = n["x"] - w/2, n["y"] - NH/2
        rect[n["id"]] = (x, y, x + w, y + NH)
        if x < 20 or y < 20 or x + w > W - 20 or y + NH > H - 20:
            errs.append(f"nó '{n['id']}' fora do canvas")
        need = text_w(n["label"]) + 32
        if need > w:
            errs.append(f"nó '{n['id']}': rótulo precisa de ~{need:.0f}px, w={w}")
    ids = list(rect)
    for i in range(len(ids)):
        for j in range(i+1, len(ids)):
            a, b = rect[ids[i]], rect[ids[j]]
            if a[0] < b[2] + 12 and b[0] < a[2] + 12 and a[1] < b[3] + 12 and b[1] < a[3] + 12:
                errs.append(f"nós sobrepostos: {ids[i]} e {ids[j]}")
    for k, L in enumerate(D.get("links", [])):
        pts = L["points"]
        ends = {L.get("from"), L.get("to")}
        for a, b in zip(pts, pts[1:]):
            for nid, r in rect.items():
                if nid in ends:
                    continue
                if seg_hits_rect(a, b, r, CW/2 - 2):
                    errs.append(f"ligação {L.get('from')}→{L.get('to')} atravessa o nó '{nid}'")
    for lp in D.get("loops", []):
        bx, by = lp["badge"]
        for nid, r in rect.items():
            if r[0]-30 < bx < r[2]+30 and r[1]-26 < by < r[3]+26 and r[0]-26 < bx < r[2]+26 and not (r[1]-10 > by+16 or by-16 > r[3]+10):
                errs.append(f"selo {lp['id']} sobre o nó '{nid}'")
    return errs

def arrow(x, y, ang, P, L=26):
    a = math.radians(ang); dx, dy = math.cos(a), math.sin(a)
    x0, y0, x1, y1 = x - dx*L/2, y - dy*L/2, x + dx*L/2, y + dy*L/2
    h, b = 9, math.radians(28)
    p1 = (x1 - h*math.cos(a-b), y1 - h*math.sin(a-b)); p2 = (x1 - h*math.cos(a+b), y1 - h*math.sin(a+b))
    return (f'<path d="M{x0:.1f} {y0:.1f} L{x1:.1f} {y1:.1f} M{p1[0]:.1f} {p1[1]:.1f} L{x1:.1f} {y1:.1f} L{p2[0]:.1f} {p2[1]:.1f}" '
            f'fill="none" stroke="{P["arrow"]}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>')

def chip(x, y, s, P):
    s = "−" if s in ("-", "−") else "+"
    yy = y + (2 if s == "−" else 1)
    return (f'<circle cx="{x:.1f}" cy="{y:.1f}" r="12" fill="#FFFFFF" stroke="{P.get("edge", P["c1"])}" stroke-width="1.5"/>'
            f'<text x="{x:.1f}" y="{yy:.1f}" font-family="{FONT}" font-weight="700" font-size="16" fill="{P["arrow"]}" '
            f'text-anchor="middle" dominant-baseline="central">{s}</text>')

def render(D, paleta):
    P = PAL[paleta]; W, H = D["width"], D["height"]
    accent = ACCENT_BRANCO if paleta == "branco" else ACCENT
    acc = {lp["id"]: lp.get("color", accent[i % len(accent)]) for i, lp in enumerate(D.get("loops", []))}
    edge = P.get("edge")  # contorno hairline: separa o fluxo branco do fundo branco
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><defs>',
         f'<linearGradient id="gn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{P["n0"]}"/><stop offset="1" stop-color="{P["n1"]}"/></linearGradient>',
         f'<linearGradient id="go" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{P["o0"]}"/><stop offset="1" stop-color="{P["o1"]}"/></linearGradient>',
         f'<linearGradient id="gc" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="{W}" y2="{H}"><stop offset="0" stop-color="{P["c0"]}"/><stop offset="1" stop-color="{P["c1"]}"/></linearGradient>',
         f'<linearGradient id="gr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{P["r0"]}"/><stop offset="1" stop-color="{P["r1"]}"/></linearGradient>',
         f'<filter id="sh" x="-20%" y="-30%" width="140%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="5"/><feOffset dy="3"/>'
         f'<feComponentTransfer><feFuncA type="linear" slope=".16"/></feComponentTransfer><feFlood flood-color="{P["sh"]}"/>'
         f'<feComposite operator="in" in2="SourceGraphic"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>',
         '</defs>', f'<rect width="{W}" height="{H}" fill="{BG}"/>']
    if D.get("eyebrow"):
        o.append(f'<text x="40" y="52" font-family="{FONT}" font-weight="500" font-size="15" fill="#6B6F73" letter-spacing="1.2">{D["eyebrow"]}</text>')
    if D.get("title"):
        o.append(f'<text x="40" y="92" font-family="{FONT}" font-weight="600" font-size="30" fill="{P["ntext"]}">{D["title"]}</text>')
    rings = D.get("rings", [])
    paths = ["M" + " L".join(f"{x} {y}" for x, y in L["points"]) for L in D.get("links", [])]
    if edge:  # 1ª passada: contorno; 2ª: miolo branco (junções se fundem = integralidade)
        o.append('<g filter="url(#sh)">')
        for r in rings:
            o.append(f'<circle cx="{r["cx"]}" cy="{r["cy"]}" r="{r["r"]}" fill="none" stroke="{edge}" stroke-width="{RW+3}"/>')
        for d in paths:
            o.append(f'<path d="{d}" fill="none" stroke="{edge}" stroke-width="{CW+3}" stroke-linejoin="round" stroke-linecap="butt"/>')
        o.append('</g>')
    for r in rings:
        o.append(f'<circle cx="{r["cx"]}" cy="{r["cy"]}" r="{r["r"]}" fill="none" stroke="url(#gr)" stroke-width="{RW}"/>')
    for d in paths:
        o.append(f'<path d="{d}" fill="none" stroke="url(#gc)" stroke-width="{CW}" stroke-linejoin="round" stroke-linecap="butt"/>')
    for r in rings:
        for a in r.get("arrows", []):
            ang, sd = a["angle"], (1 if a.get("dir", "cw") == "cw" else -1)
            t = math.radians(ang); x, y = r["cx"] + r["r"]*math.cos(t), r["cy"] + r["r"]*math.sin(t)
            o.append(arrow(x, y, ang + 90*sd, P))
            if a.get("sign"):
                t2 = math.radians(ang + 45*sd)
                o.append(chip(r["cx"] + r["r"]*math.cos(t2), r["cy"] + r["r"]*math.sin(t2), a["sign"], P))
    for L in D.get("links", []):
        pts = L["points"]; k = L.get("arrow_seg", 0)
        (x0, y0), (x1, y1) = pts[k], pts[k+1]
        Lk = math.hypot(x1-x0, y1-y0); ang = math.degrees(math.atan2(y1-y0, x1-x0))
        ta = 0.5 if (len(pts) > 2 or Lk > 220) else 0.32
        o.append(arrow(x0+(x1-x0)*ta, y0+(y1-y0)*ta, ang, P))
        if L.get("sign"):
            (ax, ay), (bx, by) = pts[-2], pts[-1]
            Ln = math.hypot(bx-ax, by-ay)
            t = 0.74 if (len(pts) == 2 and Ln <= 220) else max(0.2, 1 - 60/Ln)
            o.append(chip(ax+(bx-ax)*t, ay+(by-ay)*t, L["sign"], P))
    for n in D["nodes"]:
        w = n["w"]; x, y = n["x"] - w/2, n["y"] - NH/2
        out = n.get("kind") == "outcome"
        fill, tc = ("url(#go)", P["otext"]) if out else ("url(#gn)", P["ntext"])
        stroke = f' stroke="{edge}" stroke-width="1.5"' if edge and not out else ""
        o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{NH}" rx="{RX}" fill="{fill}"{stroke} filter="url(#sh)"/>')
        o.append(f'<text x="{n["x"]}" y="{n["y"]+1}" font-family="{FONT}" font-weight="600" font-size="20" fill="{tc}" '
                 f'text-anchor="middle" dominant-baseline="central">{n["label"]}</text>')
    for lp in D.get("loops", []):
        x, y = lp["badge"]
        o.append(f'<rect x="{x-26}" y="{y-16}" width="52" height="32" rx="16" fill="#FFFFFF" stroke="{P.get("edge", P["c1"])}" stroke-width="1.5"/>')
        o.append(f'<text x="{x}" y="{y+1}" font-family="{FONT}" font-weight="700" font-size="16" fill="{acc[lp["id"]]}" '
                 f'text-anchor="middle" dominant-baseline="central">{lp["id"]}</text>')
    if D.get("loops") and D.get("legend", True):
        ly = H - 40
        for i, lp in enumerate(D["loops"]):
            x = 60 + i * 230
            o.append(f'<rect x="{x}" y="{ly-14}" width="44" height="28" rx="14" fill="#FFFFFF" stroke="{P.get("edge", P["c1"])}" stroke-width="1.5"/>'
                     f'<text x="{x+22}" y="{ly+1}" font-family="{FONT}" font-weight="700" font-size="14" fill="{acc[lp["id"]]}" text-anchor="middle" dominant-baseline="central">{lp["id"]}</text>')
            o.append(f'<text x="{x+54}" y="{ly+1}" font-family="{FONT}" font-size="15" fill="#3D4A40" dominant-baseline="central">{lp.get("name","")}</text>')
        o.append(f'<text x="{W-60}" y="{ly+1}" font-family="{FONT}" font-size="15" fill="#5F6368" text-anchor="end" dominant-baseline="central">+ mesmo sentido    − sentido oposto</text>')
    o.append('</svg>')
    return "\n".join(o)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("entrada"); ap.add_argument("saida")
    ap.add_argument("--paleta", default=None, choices=list(PAL))
    ap.add_argument("--svg"); ap.add_argument("--zoom", type=float, default=2)
    ap.add_argument("--forcar", action="store_true", help="desenha mesmo com avisos de geometria")
    a = ap.parse_args()
    D = json.load(open(a.entrada, encoding="utf-8"))
    errs = validate(D)
    if errs:
        print("PROBLEMAS DE GEOMETRIA:"); [print(" -", e) for e in errs]
        if not a.forcar:
            sys.exit(1)
    svg = render(D, a.paleta or D.get("palette", "branco"))
    svgp = a.svg or a.saida.rsplit(".", 1)[0] + ".svg"
    open(svgp, "w", encoding="utf-8").write(svg)
    subprocess.run(["rsvg-convert", "-z", str(a.zoom), "-o", a.saida, svgp], check=True)
    print(f"ok: {a.saida} ({len(D['nodes'])} nós, {len(D.get('links', []))} ligações, {len(D.get('rings', []))} anéis)")

if __name__ == "__main__":
    main()
