"""Figures for 'Learn Azure Free'. Run from the repo root, then export each .drawio at scale 2."""
import sys, pathlib
_p = pathlib.Path(__file__).resolve()
while not (_p / "scripts" / "drawio_kit.py").exists():
    _p = _p.parent
sys.path.insert(0, str(_p / "scripts"))
from drawio_kit import *   # noqa: F403

OUT = pathlib.Path(__file__).resolve().parent

# Figure 1: free account first, against simulator first.
c = []
paths = [
    ("free", 20, "FREE ACCOUNT FIRST", "learning the portal while the credit runs", [
        ("Day 1", "sign up, card needed, 30-day clock starts", AMB_F, AMB_S),
        ("Week 1", "learn the portal, unsure what costs money", AMB_F, AMB_S),
        ("Week 2", "work gets busy, the clock keeps running", AMB_F, AMB_S),
        ("Day 30", "credit lost, subscription disabled", RED_F, RED_S)]),
    ("sim", 540, "SIMULATOR FIRST", "learning first, credit saved for a real project", [
        ("Weeks 1 and 2", "free labs in the browser, no account", FILL, STROKE),
        ("Week 3", "break things safely, fix broken setups", FILL, STROKE),
        ("Week 4", "guided project, then a timed mock exam", FILL, STROKE),
        ("Now open the free account", "30 days and $200 for one real project", GRN_F, GRN_S)]),
]
for k, x, title, sub, steps in paths:
    c.append(frame(f"{k}f", "", x, 20, 480, 500))
    c.append(text(f"{k}t", title, x + 24, 32, 430, 28, size=18, bold=True))
    c.append(text(f"{k}s", sub, x + 24, 60, 430, 24, size=14, color=MUTED))
    for n, (h, note, f, s) in enumerate(steps):
        c.append(box(f"{k}{n}", f"{h}\n{note}", x + 24, 100 + n * 104, 432, 76, f, s, size=15, align="left", bold_first=True))
        if n:
            c.append(edge(f"{k}e{n}", f"{k}{n-1}", f"{k}{n}", exitX=0.5, exitY=1, entryX=0.5, entryY=0))
write(OUT, "azure-free-account-vs-simulator-first", "Free account first or simulator first", c)

# Figure 2: four roadmaps as lanes.
c = []
for t, x in (("Your goal", 20), ("Start", 300), ("Then", 560), ("Next", 820), ("Show this", 1080)):
    c.append(text(f"h{x}", t, x, 10, 220, 28, size=16, bold=True, align="center"))
lanes = [
    ("Administrator,\nthen architect", ["AZ-900\nAzure Fundamentals", "AZ-104\nAzure Administrator", "AZ-305\ncourse coming soon"], "A governed\nlanding zone"),
    ("AI developer", ["AI-901\nAzure AI Fundamentals", "AI-103\nAI Apps and Agents", "AI-500\nMulti-Agent Expert"], "A customer-service\nagent"),
    ("Cloud back end\nor MLOps", ["AZ-900\nAzure Fundamentals", "AI-200\nAI Cloud Developer", "AI-300\nMLOps Engineer"], "A deployed\nback end"),
    ("Developer\nproductivity", ["GH-300\nGitHub Copilot", "AI-103\nAI Apps and Agents"], "A Copilot workflow\nyou use daily"),
]
for r, (goal, exams, show) in enumerate(lanes):
    y = 54 + r * 104
    c.append(box(f"g{r}", goal, 20, y, 220, 74, AMB_F, AMB_S, size=15))
    prev = f"g{r}"
    for n, e in enumerate(exams):
        soon = "soon" in e
        c.append(box(f"x{r}{n}", e, 300 + n * 260, y, 210, 74, GREY_F if soon else FILL, GREY_S if soon else STROKE, size=14, bold_first=True))
        c.append(edge(f"e{r}{n}", prev, f"x{r}{n}", exitX=1, exitY=0.5, entryX=0, entryY=0.5, dashed=soon))
        prev = f"x{r}{n}"
    c.append(box(f"s{r}", show, 1080, y, 220, 74, GRN_F, GRN_S, size=15))
    c.append(edge(f"es{r}", prev, f"s{r}", exitX=1, exitY=0.5, entryX=0, entryY=0.5))
write(OUT, "azure-learning-roadmaps-by-role", "Azure roadmaps by role", c)

# Figure 3: six pains and the free fix for each, as friendly cards.
c = []
c.append(text("ph", "Learning Azure: which of these is you?", 20, 10, 1180, 44, size=28, bold=True, align="center"))
pains = [
    ("\u23f0", "My free trial expired.\nI was busy at work.", "Labs with no clock"),
    ("\U0001f4b3", "It wants a credit card.\nI don't have one.", "No account needed"),
    ("\U0001f631", "Did I stop that VM?\nIt is 2 a.m.", "Practice VMs cost $0"),
    ("\U0001f9ed", "The portal looks nothing\nlike the tutorial.", "Labs check every task"),
    ("\U0001f4fa", "40 hours of video.\nStill can't build it.", "Drag, drop and test"),
    ("\U0001f92f", "So many exams!\nWhich one is for me?", "One roadmap per role"),
]
for n, (emoji, pain, fix) in enumerate(pains):
    x, y = 20 + (n % 3) * 400, 74 + (n // 3) * 310
    c.append(box(f"pcard{n}", "", x, y, 380, 290, "#FFF7F7", RED_S))
    c.append(text(f"pemo{n}", emoji, x + 20, y + 14, 340, 92, size=64, align="center"))
    c.append(text(f"ptxt{n}", pain, x + 14, y + 112, 352, 80, size=23, bold=True, align="center"))
    c.append(box(f"pfix{n}", "\u2713  " + fix, x + 20, y + 212, 340, 58, GRN_F, GRN_S, size=21))
c.append(text("pf", "Free for you at azure.msdevbuild.com", 20, 700, 1180, 40, size=22, bold=True, color="#005A9E", align="center"))
write(OUT, "azure-learning-pain-points-and-fixes", "Azure learning pains and fixes", c)
