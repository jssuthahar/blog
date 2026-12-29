"""Figures for 'Cyber Attack Awareness 2026'. Run from the repo root, then export each .drawio at scale 2."""
import sys, pathlib
_p = pathlib.Path(__file__).resolve()
while not (_p / "scripts" / "drawio_kit.py").exists():
    _p = _p.parent
sys.path.insert(0, str(_p / "scripts"))
from drawio_kit import *   # noqa: F403

OUT = pathlib.Path(__file__).resolve().parent
BLUE_T = "#005A9E"

# 1: every platform, the same four moves.
c = [text("t", "Different doors. The same four moves.", 20, 6, 1240, 44, size=28, bold=True, align="center")]
for n, (h, f, s) in enumerate([("1. The hook", FILL, STROKE), ("2. The hurry", AMB_F, AMB_S), ("3. The key", AMB_F, AMB_S), ("4. The theft", RED_F, RED_S)]):
    c.append(box(f"h{n}", h, 240 + n * 260, 62, 240, 48, f, s, size=20))
rows = [
    ("\U0001f4ac", "WhatsApp", ["\"I sent you a code\nby mistake\"", "\"Quick, please!\"", "Your 6-digit code", "Your account, then\nyour family's money"]),
    ("\U0001f4f1", "Phone", ["\"Your parcel is\non hold\"", "\"30 minutes left\"", "You install\na fake app", "It reads your\nbank codes"]),
    ("\U0001f4f8", "Social media", ["\"Your page broke\nour rules\"", "\"Deleted in\n24 hours\"", "Password typed on\na fake page", "Your page, used to\ntrick your friends"]),
    ("\U0001f3e6", "Bank", ["\"Scan to receive\nmoney\"", "\"I am at the ATM\nnow\"", "Your PIN", "Your savings"]),
    ("\U0001f4bb", "Computer", ["\"Virus found! Call\nthis number\"", "\"Do not turn off\nyour PC\"", "Remote control\nof your screen", "Files, passwords\nand money"]),
    ("\U0001f399\ufe0f", "AI voice", ["Your son's voice,\ncrying", "\"Don't tell Dad\"", "Your trust", "A bank transfer"]),
]
for r, (e, name, cells) in enumerate(rows):
    y = 126 + r * 92
    c.append(text(f"e{r}", e, 20, y, 60, 76, size=38, align="center"))
    c.append(text(f"n{r}", name, 84, y, 150, 76, size=20, bold=True))
    for n, v in enumerate(cells):
        c.append(box(f"c{r}{n}", v, 240 + n * 260, y, 240, 76, "#FFF7F7" if n == 3 else "#FFFFFF", RED_S if n == 3 else STROKE, size=18))
c.append(text("f", "Break any one move and the attack stops. The easiest one to break is the hurry.", 20, 690, 1240, 40, size=20, bold=True, color=BLUE_T, align="center"))
write(OUT, "how-cyber-attacks-work-each-platform", "How attacks work on each platform", c)

# 2: red flags in one message.
c = [text("t", "One message, five warning signs", 20, 6, 1120, 44, size=28, bold=True, align="center")]
c.append(box("chat", "", 340, 66, 440, 520, "#F3F8FD", STROKE))
msgs = [
    ("+00 000 000 000", 84, 52, GREY_F, GREY_S), ("Dear Customer,", 150, 52, "#FFFFFF", GREY_S),
    ("Your electricity will be CUT\nat 9:30 tonight.", 216, 84, "#FFFFFF", GREY_S),
    ("Install this app to pay:\nbill-update.apk", 314, 84, "#FFFFFF", GREY_S),
    ("Send us the code\nyou receive.", 412, 84, "#FFFFFF", GREY_S)]
for n, (m, y, h, f, s) in enumerate(msgs):
    c.append(box(f"m{n}", m, 364, y, 392, h, f, s, size=20, align="left"))
flags = [("Unknown number", 20, 80, 0), ("It does not know\nyour name", 840, 142, 1), ("It scares you\nand hurries you", 20, 222, 2),
         ("It sends an app file", 840, 326, 3), ("It asks for a code", 20, 424, 4)]
for n, (l, x, y, m) in enumerate(flags):
    c.append(box(f"g{n}", f"{n+1}. {l}", x, y, 280, 66, RED_F, RED_S, size=19))
    left = x < 300
    c.append(edge(f"l{n}", f"g{n}", f"m{m}", exitX=1 if left else 0, exitY=0.5, entryX=0 if left else 1, entryY=0.5))
c.append(box("fix", "\u2713  One sign is enough. Do not reply. Block, report, delete.", 340, 604, 440, 62, GRN_F, GRN_S, size=17))
write(OUT, "whatsapp-scam-message-warning-signs", "WhatsApp scam warning signs", c)


def two(filename, title, cols, foot):
    c = [text("t", title, 20, 6, 1140, 44, size=28, bold=True, align="center")]
    for k, (emoji, head, items) in enumerate(cols):
        x = 20 + k * 580
        c.append(frame(f"f{k}", "", x, 62, 560, 110 + len(items) * 92))
        c.append(text(f"e{k}", emoji, x + 16, 72, 64, 64, size=40, align="center"))
        c.append(text(f"h{k}", head, x + 92, 72, 450, 64, size=26, bold=True))
        for n, (a, b) in enumerate(items):
            c.append(box(f"i{k}{n}", f"{a}\n{b}", x + 20, 150 + n * 92, 520, 78, FILL, STROKE, size=19, align="left", bold_first=True))
    y = 190 + len(cols[0][2]) * 92
    c.append(box("ft", foot, 20, y, 1140, 56, GRN_F, GRN_S, size=20))
    write(OUT, filename, title, c)


# 3 and 4: two devices side by side.
two("android-iphone-security-settings", "Five locks for your phone", [
    ("\U0001f916", "Android", [("Update", "Settings > System > Software updates"), ("Scan apps", "Play Store > profile icon > Play Protect"),
        ("Check permissions", "Security & privacy > Privacy > Permission manager"), ("Stop thieves", "Google > All services > Theft protection"),
        ("Find a lost phone", "Find Hub, or android.com/find")]),
    ("\U0001f34e", "iPhone and iPad", [("Update", "Settings > General > Software Update"), ("Lock the screen", "Settings > Face ID & Passcode"),
        ("Stop thieves", "Face ID & Passcode > Stolen Device Protection"), ("Lock your account", "[your name] > Sign-In & Security"),
        ("Find a lost phone", "Settings > [your name] > Find My")]),
], "\u2713  Menu names differ a little between phones. If you cannot see one, search inside Settings.")
two("windows-mac-security-settings", "Five locks for your computer", [
    ("\U0001fa9f", "Windows 11", [("Update", "Settings > Windows Update"), ("Virus protection", "Windows Security > Virus & threat protection"),
        ("Firewall", "Windows Security > Firewall & network protection"), ("Block bad downloads", "Windows Security > App & browser control"),
        ("Lock your files", "Privacy & security > Device encryption")]),
    ("\U0001f4bb", "Mac", [("Update", "System Settings > General > Software Update"), ("Virus protection", "XProtect, built in. Nothing to turn on"),
        ("Firewall", "System Settings > Network > Firewall"), ("Block bad downloads", "Privacy & Security > Allow apps downloaded from"),
        ("Lock your files", "Privacy & Security > FileVault")]),
], "\u2713  All of this is already on your computer. You do not need to buy anything.")

# 5: money in, money out.
c = [text("t", "Does this need your PIN?", 20, 6, 1100, 44, size=28, bold=True, align="center")]
for k, (x, e, h, sub, items, f, s) in enumerate([
    (20, "\U0001f4b0", "Money coming IN", "No PIN. Ever.", ["Someone sends to your number", "Someone scans YOUR QR code", "A refund or a prize"], GRN_F, GRN_S),
    (580, "\U0001f4b8", "Money going OUT", "PIN needed.", ["You send to a number", "You scan THEIR QR code", "You approve a payment"], RED_F, RED_S)]):
    c.append(frame(f"f{k}", "", x, 62, 540, 460, stroke=s))
    c.append(text(f"e{k}", e, x + 20, 76, 500, 90, size=60, align="center"))
    c.append(text(f"h{k}", h, x + 20, 168, 500, 38, size=28, bold=True, align="center"))
    c.append(box(f"s{k}", sub, x + 110, 214, 320, 60, f, s, size=26))
    for n, i in enumerate(items):
        c.append(text(f"i{k}{n}", "\u2022  " + i, x + 60, 296 + n * 66, 440, 56, size=22))
c.append(box("ft", "If someone says \"enter your PIN to receive\", it is a scam.", 20, 542, 1100, 62, AMB_F, AMB_S, size=24))
write(OUT, "upi-pin-receive-vs-pay-money", "UPI PIN receive or pay", c)

# 6: AI voice call.
c = [text("t", "The voice sounds real. Check anyway.", 20, 6, 1160, 44, size=28, bold=True, align="center")]
steps = [("\U0001f4de", "The call", "\"Mum, I had an accident.\nSend money now.\"", RED_F, RED_S),
         ("\u270b", "Hang up", "Say \"I will call you back.\"\nReal family will wait.", AMB_F, AMB_S),
         ("\U0001f4d2", "Call back", "Use the number already\nsaved in your phone.", FILL, STROKE),
         ("\U0001f511", "Ask the word", "Your secret family word.\nAI does not know it.", GRN_F, GRN_S)]
for n, (e, h, d, f, s) in enumerate(steps):
    x = 20 + n * 300
    c.append(box(f"b{n}", "", x, 66, 260, 300, f, s))
    c.append(text(f"e{n}", e, x + 10, 80, 240, 90, size=58, align="center"))
    c.append(text(f"h{n}", f"{n+1}. {h}", x + 10, 176, 240, 40, size=24, bold=True, align="center"))
    c.append(text(f"d{n}", d, x + 6, 226, 248, 110, size=18, align="center"))
    if n:
        c.append(edge(f"a{n}", f"b{n-1}", f"b{n}", exitX=1, exitY=0.5, entryX=0, entryY=0.5))
c.append(text("f", "The same check works for a video call from your boss, a friend or a famous person.", 20, 384, 1160, 40, size=20, bold=True, color=BLUE_T, align="center"))
write(OUT, "ai-voice-cloning-scam-check", "AI voice scam check", c)

# 7: first hour.
c = [text("t", "Hacked? Do these six things, in this order", 20, 6, 1160, 44, size=28, bold=True, align="center")]
steps = [("\U0001f4f5", "Cut the link", "Turn off Wi-Fi and data on\nthe hacked device"), ("\U0001f3e6", "Call your bank", "Use the number on your card.\nAsk them to block payments"),
         ("\u260e\ufe0f", "Report it", "Your country's official\nfraud line or the police"), ("\U0001f4f1", "Use a clean device", "Change your email password\nfirst, then the bank"),
         ("\U0001f6aa", "Throw them out", "Log out all devices\nyou do not know"), ("\U0001f4f7", "Keep the proof", "Screenshots, numbers,\ntransaction IDs")]
for n, (e, h, d) in enumerate(steps):
    x, y = 20 + (n % 3) * 400, 66 + (n // 3) * 270
    urgent = n < 3
    c.append(box(f"b{n}", "", x, y, 360, 236, RED_F if urgent else FILL, RED_S if urgent else STROKE))
    c.append(text(f"e{n}", e, x + 10, y + 12, 340, 76, size=50, align="center"))
    c.append(text(f"h{n}", f"{n+1}. {h}", x + 10, y + 94, 340, 40, size=25, bold=True, align="center"))
    c.append(text(f"d{n}", d, x + 10, y + 142, 340, 76, size=20, align="center"))
    if n % 3:
        c.append(edge(f"a{n}", f"b{n-1}", f"b{n}", exitX=1, exitY=0.5, entryX=0, entryY=0.5))
c.append(text("f", "Red steps first. Every minute counts when money is moving.", 20, 584, 1160, 40, size=20, bold=True, color=RED_T, align="center"))
write(OUT, "hacked-phone-emergency-steps", "Emergency steps", c)
