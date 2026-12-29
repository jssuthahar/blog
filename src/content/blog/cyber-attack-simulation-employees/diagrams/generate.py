"""Figures for 'Cyber Attack Awareness 2026'. Run from the repo root, then export each .drawio at scale 2."""
import sys, pathlib
_p = pathlib.Path(__file__).resolve()
while not (_p / "scripts" / "drawio_kit.py").exists():
    _p = _p.parent
sys.path.insert(0, str(_p / "scripts"))
from drawio_kit import *   # noqa: F403

OUT = pathlib.Path(__file__).resolve().parent
BLUE_T = "#005A9E"

# 8: the newer attacks, one rule each. Made to be printed or posted at work.
c = [text("t", "12 smarter attacks. 12 short rules.", 20, 6, 1300, 44, size=30, bold=True, align="center")]
cards = [("\U0001f47b", "WhatsApp ghost", "Never type a website's\ncode into WhatsApp"), ("\U0001f916", "Fake robot check", "Never paste a command\ninto your computer"),
         ("\U0001f4b3", "Tap your card", "Never tap your card on\na phone for a caller"), ("\U0001f4de", "Merge this call", "Never merge calls\nfor a stranger"),
         ("#\ufe0f\u20e3", "Dial this code", "Never dial a code\nfrom a stranger"), ("\U0001f4e1", "Fake tower", "Never trust a text\nby its sender name"),
         ("\U0001f4f6", "Moved number", "Never ignore a sudden\n\"No service\""), ("\U0001f17f\ufe0f", "QR sticker", "Never pay before you\nread the address"),
         ("\U0001f9e9", "Free AI helper", "Never add an extension\nthat reads everything"), ("\U0001f3ad", "Wrong login code", "Never enter a code\nyou did not ask for"),
         ("\U0001f9fe", "New bank account", "Never change bank\ndetails by email alone"), ("\U0001f3a7", "Fake IT helpdesk", "Never give control to\nIT that called you")]
for n, (e, h, d) in enumerate(cards):
    x, y = 20 + (n % 4) * 330, 66 + (n // 4) * 226
    c.append(box(f"b{n}", "", x, y, 310, 206, AMB_F if n > 8 else FILL, AMB_S if n > 8 else STROKE))
    c.append(text(f"e{n}", e, x + 10, y + 8, 290, 66, size=42, align="center"))
    c.append(text(f"h{n}", h, x + 10, y + 76, 290, 36, size=22, bold=True, align="center"))
    c.append(text(f"d{n}", d, x + 10, y + 118, 290, 72, size=19, align="center"))
c.append(text("f", "Not sure? Stop. Hang up. Check with a number you already have.  \u00b7  blog.msdevbuild.com", 20, 746, 1300, 40, size=20, bold=True, color=BLUE_T, align="center"))
write(OUT, "smarter-cyber-attacks-2026-rules", "Smarter attacks and rules", c)

# Three levels of defence as a staircase. Columns share one floor and each is taller than the last.
c = [text("t", "From beginner to expert: three levels of defence", 20, 0, 1040, 50, size=36, bold=True, align="center")]
levels = [("Beginner", "Everyone", ["Stop. Hang up. Check.", "Never share a code", "Report it early"]),
          ("Intermediate", "Team leads", ["Call back on a\nknown number", "Two people approve\npayments", "Passkeys on email"]),
          ("Expert", "IT and security", ["Block device code\nsign-in", "Limit outside chats\nand extensions", "Revoke sessions,\nthen investigate"])]
FLOOR = 610
for n, (name, who, items) in enumerate(levels):
    x, h = 20 + n * 352, 360 + n * 75
    y = FLOOR - h
    c.append(box(f"b{n}", "", x, y, 336, h))
    c.append(text(f"h{n}", f"{n + 1}. {name}", x + 10, y + 16, 316, 48, size=36, bold=True, align="center"))
    c.append(text(f"w{n}", who, x + 10, y + 66, 316, 36, size=27, bold=True, color=BLUE_T, align="center"))
    row = (h - 122) // 3
    for k, item in enumerate(items):
        c.append(text(f"i{n}{k}", item, x + 10, y + 108 + k * row, 316, row, size=28, align="center"))
c.append(text("f", "Each level needs the one before it.", 20, 630, 1040, 46, size=30, bold=True, color=BLUE_T, align="center"))
write(OUT, "cyber-attack-defence-beginner-to-expert", "Three levels of defence", c)
