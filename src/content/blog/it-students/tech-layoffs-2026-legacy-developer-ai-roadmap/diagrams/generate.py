"""Figures for 'Tech Layoffs 2026: A 12-Month AI Roadmap for Legacy Developers'.

Run from the repo root, then export each .drawio at scale 2:

    python3 src/content/blog/it-students/tech-layoffs-2026-legacy-developer-ai-roadmap/diagrams/generate.py
"""
import sys, pathlib
_p = pathlib.Path(__file__).resolve()
while not (_p / "scripts" / "drawio_kit.py").exists():
    _p = _p.parent
sys.path.insert(0, str(_p / "scripts"))
from drawio_kit import *   # noqa: F403

OUT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else __file__).resolve()
OUT = OUT if OUT.is_dir() else OUT.parent

# ================================================================ Figure 1 ===
# Before and after on the same legacy services project.
import base64 as _b64

def tinted(rel, colour):
    """A Material icon recoloured for this figure (Apache 2.0 permits it)."""
    svg = (pathlib.Path("public/icons") / rel).read_text()
    svg = svg.replace("<svg ", f'<svg fill="{colour}" ', 1)
    return "data:image/svg+xml," + _b64.b64encode(svg.encode()).decode()

def pic(i, rel, colour, x, y, s=40):
    BOUNDS.append((x, y, x + s, y + s))
    st = f"shape=image;html=1;imageAspect=0;aspect=fixed;image={tinted(rel, colour)};"
    return (f'<mxCell id="{i}" value="" style="{st}" vertex="1" parent="1">'
            f'<mxGeometry x="{x}" y="{y}" width="{s}" height="{s}" as="geometry"/></mxCell>')

BLUE_I, GREEN_I, RED_I, GREY_I, AMBER_I = "#2E5C8A", "#3E7B32", "#B85450", "#9AA1AB", "#B7950B"
c = []
# --- before ---------------------------------------------------------------
c.append(frame("fb", "", 20, 20, 430, 470))
c.append(text("fbt", "BEFORE: eleven developers", 40, 32, 390, 26, size=16, bold=True))
c.append(text("fbs", "a legacy claims platform on a services contract", 40, 58, 390, 22, size=12, color=MUTED))
for n in range(11):
    r, k = divmod(n, 6)
    c.append(pic(f"pb{n}", "material/person.svg", BLUE_I, 48 + k * 64, 96 + r * 58, 44))
tasks_b = [("Framework upgrade", "old framework to new: four months, six people"),
           ("Unit tests", "always next sprint, never finished"),
           ("CRUD screens and tickets", "most of every week")]
for n, (t, note) in enumerate(tasks_b):
    c.append(box(f"tb{n}", f"{t}\n{note}", 40, 232 + n * 82, 390, 66, AMB_F, AMB_S, size=13,
                 align="left", bold_first=True))

# --- what changed ---------------------------------------------------------
c.append(text("mt", "WHAT CHANGED", 486, 32, 250, 26, size=16, bold=True, align="center"))
changes = [("material/payments.svg", "Contract renewed", "at a lower price", AMBER_I, AMB_F, AMB_S),
           ("material/smart-toy.svg", "AI agents arrive", "modernization, agent mode", BLUE_I, FILL, STROKE),
           ("material/trending-down.svg", "Budget moves", "into AI projects", RED_I, RED_F, RED_S)]
for n, (ic, t, note, col, f, st) in enumerate(changes):
    y = 96 + n * 120
    c.append(box(f"cb{n}", f"{t}\n{note}", 486, y, 250, 84, f, st, size=13, align="left",
                 bold_first=True, pad_left=64))
    c.append(pic(f"ci{n}", ic, col, 500, y + 22, 40))
c.append(free_edge("arr1", 450, 255, 486, 255))
c.append(free_edge("arr2", 736, 255, 772, 255))
c.append(text("mtag", "Same project. Same codebase.", 486, 452, 250, 26, size=13, color=MUTED, align="center"))

# --- after ----------------------------------------------------------------
c.append(frame("fa", "", 772, 20, 470, 470))
c.append(text("fat", "AFTER: five developers and AI agents", 792, 32, 430, 26, size=16, bold=True))
c.append(text("fas", "six roles removed, the work still done", 792, 58, 430, 22, size=12, color=MUTED))
for n in range(5):
    c.append(pic(f"pa{n}", "material/person.svg", GREEN_I, 800 + n * 64, 96, 44))
for n in range(2):
    c.append(pic(f"ra{n}", "material/smart-toy.svg", BLUE_I, 1120 + n * 56, 96, 44))
for n in range(6):
    c.append(pic(f"po{n}", "material/person-off.svg", RED_I, 800 + n * 64, 154, 44))
tasks_a = [("Upgrade done in three weeks", "an agent plans it, two people review it", GRN_F, GRN_S),
           ("Tests written in an afternoon", "agent mode, checked by a person", GRN_F, GRN_S),
           ("Who stays", "designs the system, builds AI features,\nowns cost and security", GRN_F, GRN_S)]
for n, (t, note, f, st) in enumerate(tasks_a):
    h = 84 if n == 2 else 66
    c.append(box(f"ta{n}", f"{t}\n{note}", 792, 232 + n * 82, 430, h, f, st, size=13,
                 align="left", bold_first=True))
write(OUT, "why-legacy-developer-roles-shrink", "Why legacy developer roles shrink", c)

# ================================================================ Figure 2 ===
# The 12-month roadmap: five phases, four rows each.
c = []
phases = [
    ("Phase 0", "December 2026", "Safety net",
     "CV with numbers\nsix months of savings\nlist your routine tasks", "No exam", "Updated CV and\na task list"),
    ("Phase 1", "Jan to Mar 2027", "AI-assisted developer",
     "GitHub Copilot daily\ncustom instructions\nPython basics", "GH-300\nGitHub Copilot", "One task you did by\nhand, now automated"),
    ("Phase 2", "Apr to Jun 2027", "AI in your stack",
     "RAG and tool calling\nin your stack\nevaluation test set", "AI-103\nAI Apps and Agents", "A deployed RAG app\nwith an agent"),
    ("Phase 3", "Jul to Sep 2027", "System design for AI",
     "cloud backend, queues\ncaching, retries\ncost per request", "AI-200\nAI Cloud Developer", "A design document\nwith cost per 1,000"),
    ("Phase 4", "Oct to Dec 2027", "Specialise, be visible",
     "multi-agent, security\nor operations path\ninterview practice", "AI-500, SC-500\nor AZ-104", "Public portfolio,\narticles, a talk"),
]
X0, W, G = 150, 220, 36
rows = [("Learn", 96, 112), ("Exam", 226, 62), ("Show", 306, 72)]
for label, ry, rh in rows:
    c.append(text(f"rl{label}", label, 20, ry, 110, rh, size=15, bold=True, align="right"))
for n, (ph, when, name, learn, cert, show) in enumerate(phases):
    x = X0 + n * (W + G)
    c.append(box(f"p{n}", f"{ph}: {name}\n{when}", x, 10, W, 66, FILL, STROKE, size=14, bold_first=True))
    c.append(box(f"l{n}", learn, x, 96, W, 112, "#FFFFFF", STROKE, size=13))
    c.append(box(f"c{n}", cert, x, 226, W, 62, AMB_F, AMB_S, size=13))
    c.append(box(f"s{n}", show, x, 306, W, 72, GRN_F, GRN_S, size=13))
    if n:
        c.append(edge(f"pe{n}", f"p{n-1}", f"p{n}", exitX=1, exitY=0.5, entryX=0, entryY=0.5))
write(OUT, "ai-era-developer-roadmap-12-months", "2027 roadmap", c)

# ================================================================ Figure 3 ===
# Microsoft AI certification map for software developers.
c = []
cols = [("Optional entry", 30), ("Start here", 310), ("Associate", 590), ("Next step", 990)]
for t, x in cols:
    c.append(text(f"h{x}", t, x, 6, 240, 26, size=15, bold=True, align="center"))
W, H = 240, 70
c.append(box("ai901", "AI-901\nAzure AI Fundamentals", 30, 70, W, H, GREY_F, GREY_S, size=14, bold_first=True))
c.append(box("az900", "AZ-900\nAzure Fundamentals", 30, 250, W, H, GREY_F, GREY_S, size=14, bold_first=True))
c.append(box("gh300", "GH-300\nGitHub Copilot, every developer", 310, 160, W, H, FILL, STROKE, size=14, bold_first=True))
c.append(box("ai103", "AI-103\nAI Apps and Agents Developer", 590, 50, W, H, GRN_F, GRN_S, size=14, bold_first=True))
c.append(box("ai200", "AI-200\nAI Cloud Developer", 590, 190, W, H, FILL, STROKE, size=14, bold_first=True))
c.append(box("sc500", "SC-500\nCloud and AI Security", 590, 330, W, H, FILL, STROKE, size=14, bold_first=True))
c.append(box("ai500", "AI-500 (Expert)\nMulti-Agent AI Solutions", 990, 50, W, H, GRN_F, GRN_S, size=14, bold_first=True))
c.append(box("az104", "AZ-104\nAzure Administrator", 990, 190, W, H, FILL, STROKE, size=14, bold_first=True))
c.append(edge("e1", "ai901", "gh300", dashed=True, exitX=1, exitY=0.5, entryX=0, entryY=0.25))
c.append(edge("e2", "az900", "gh300", dashed=True, exitX=1, exitY=0.5, entryX=0, entryY=0.75))
c.append(edge("e3", "gh300", "ai103", label="main AI path", exitX=1, exitY=0.25, entryX=0, entryY=0.5))
c.append(edge("e4", "gh300", "ai200", exitX=1, exitY=0.5, entryX=0, entryY=0.5))
c.append(edge("e5", "gh300", "sc500", exitX=1, exitY=0.75, entryX=0, entryY=0.5))
c.append(edge("e6", "ai103", "ai500", label="needs AI-103", exitX=1, exitY=0.5, entryX=0, entryY=0.5))
c.append(edge("e7", "ai200", "az104", label="optional", dashed=True, exitX=1, exitY=0.5, entryX=0, entryY=0.5))
write(OUT, "microsoft-ai-certification-roadmap-developers", "Microsoft AI certification roadmap", c)
# ================================================================ Figure 4 ===
# The free hands-on tools on azure.msdevbuild.com, grouped by what you do.
c = []
groups = [
    ("See it", "material/language.svg", BLUE_I, FILL, STROKE,
     [("3D Explorer", "datacenters, zones, regions"), ("Azure Simulator", "outages, spikes, bills")]),
    ("Do it", "material/terminal.svg", GREEN_I, GRN_F, GRN_S,
     [("Foundry labs", "models, guardrails, evals"), ("Architecture builder", "VNets, NSGs, endpoints"),
      ("Troubleshooting labs", "five broken setups"), ("Guided projects", "RAG back end, AI agent")]),
    ("Prove it", "material/verified-user.svg", AMBER_I, AMB_F, AMB_S,
     [("Mock exam", "real format, timed"), ("Smart practice", "readiness by domain"),
      ("161 interview questions", "plus a mock interview")]),
    ("Keep going", "material/schedule.svg", GREY_I, GREY_F, GREY_S,
     [("Study plan", "day by day, reminders"), ("Games and cheat sheet", "XP, printable revision"),
      ("Offline app", "Android, iPhone, Windows, Mac")]),
]
W, G = 270, 30
for n, (title, ic, col, f, st, items) in enumerate(groups):
    x = 20 + n * (W + G)
    c.append(frame(f"g{n}", "", x, 20, W, 470))
    c.append(pic(f"gi{n}", ic, col, x + 18, 36, 40))
    c.append(text(f"gt{n}", title, x + 68, 36, W - 80, 40, size=18, bold=True))
    for k, (t, note) in enumerate(items):
        c.append(box(f"g{n}b{k}", f"{t}\n{note}", x + 16, 96 + k * 96, W - 32, 76, f, st, size=13,
                     align="left", bold_first=True))
    if n:
        c.append(free_edge(f"ga{n}", x - G, 255, x, 255))
c.append(text("foot", "Free, in the browser, no Azure account needed  ·  azure.msdevbuild.com", 20, 500, 4 * W + 3 * G, 28,
              size=14, color=MUTED, align="center"))
write(OUT, "msdevbuild-azure-hands-on-learning-tools", "Hands-on Azure learning tools", c)
# ================================================================ Figure 5 ===
# Comfort, fear, learning and growth zones for a developer on a legacy system.
def ring(i, label, cx, cy, w, h, fill, stroke, top):
    BOUNDS.append((cx - w // 2, cy - h // 2, cx + w // 2, cy + h // 2))
    st = (f"ellipse;whiteSpace=wrap;html=1;fillColor={fill};strokeColor={stroke};strokeWidth=2;"
          f"verticalAlign=top;spacingTop={top};fontSize=16;fontStyle=1;fontColor={TEXT};")
    return (f'<mxCell id="{i}" value="{esc(label)}" style="{st}" vertex="1" parent="1">'
            f'<mxGeometry x="{cx - w // 2}" y="{cy - h // 2}" width="{w}" height="{h}" as="geometry"/></mxCell>')

c = []
CX, CY = 300, 290
c.append(ring("zg", "GROWTH ZONE", CX, CY, 560, 520, GRN_F, GRN_S, 22))
c.append(ring("zl", "LEARNING ZONE", CX, CY + 30, 420, 400, FILL, STROKE, 22))
c.append(ring("zf", "FEAR ZONE", CX, CY + 60, 290, 280, RED_F, RED_S, 22))
c.append(ring("zc", "COMFORT\nZONE", CX, CY + 90, 160, 150, AMB_F, AMB_S, 48))
c.append(text("you", "most developers are here", CX - 100, CY - 40, 200, 22, size=12, color=RED_T, align="center", bold=True))
zones = [
    ("Growth zone", "AI-103 passed, an AI feature shipped,\nyou help the next person across", GRN_F, GRN_S),
    ("Learning zone", "Copilot daily, Python 2 hours a week,\na first RAG app, free 3D labs", FILL, STROKE),
    ("Fear zone", "\"AI will replace me\", \"no time\", \"too old\",\nlayoff posts at midnight", RED_F, RED_S),
    ("Comfort zone", "same app, same tickets, nine years,\nAI at work: not yet", AMB_F, AMB_S),
]
for n, (t, note, f, st) in enumerate(zones):
    c.append(box(f"zb{n}", f"{t}\n{note}", 640, 50 + n * 124, 400, 96, f, st, size=14, align="left", bold_first=True))
c.append(text("zt", "The way out of fear is one small action: one hour, one real task, this week.", 640, 548, 420, 44, size=13, color=MUTED))
write(OUT, "developer-comfort-zone-fear-zone-growth-zone", "Developer comfort, fear, learning and growth zones", c)
# ================================================================ Figure 6 ===
# Do and don't guidelines, for developers and for companies.
c = []
cols = [
    ("FOR DEVELOPERS", "material/person.svg", BLUE_I,
     ["Use an approved AI tool every day", "Review every line the AI writes", "Own one AI feature end to end",
      "Write down what only you know"],
     ["Paste secrets or customer data into AI", "Wait for the company to plan your career",
      "Collect badges with no project"]),
    ("FOR COMPANIES", "material/work.svg", BLUE_I,
     ["Reskill before you replace", "Give approved AI tools and paid learning hours",
      "Pair legacy experts with AI agents", "Publish an AI and data policy"],
     ["Cut the people who hold system knowledge", "Buy AI tools with no time to learn them",
      "Measure people by tickets closed"]),
]
for n, (title, ic, col, dos, donts) in enumerate(cols):
    x = 20 + n * 540
    c.append(frame(f"gf{n}", "", x, 20, 510, 560))
    c.append(pic(f"gfi{n}", ic, col, x + 20, 36, 40))
    c.append(text(f"gft{n}", title, x + 72, 36, 400, 40, size=18, bold=True))
    c.append(text(f"gdo{n}", "DO", x + 20, 92, 200, 24, size=14, bold=True, color="#3E7B32"))
    for k, t in enumerate(dos):
        c.append(box(f"gd{n}{k}", "\u2713  " + t, x + 20, 120 + k * 58, 470, 46, GRN_F, GRN_S, size=14, align="left"))
    c.append(text(f"gdn{n}", "DON'T", x + 20, 362, 200, 24, size=14, bold=True, color=RED_T))
    for k, t in enumerate(donts):
        c.append(box(f"gx{n}{k}", "\u2717  " + t, x + 20, 390 + k * 58, 470, 46, RED_F, RED_S, size=14, align="left"))
write(OUT, "ai-era-guidelines-developers-companies", "AI era guidelines for developers and companies", c)
print("figures written")
