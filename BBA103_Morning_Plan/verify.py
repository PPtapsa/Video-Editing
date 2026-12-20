"""Checks every number and every MJ-12D key sequence used in the plan.

Run:  python3 verify.py      (prints PASS/FAIL per line; exits 1 on any FAIL)

The calculator model follows ONLY the behaviour given in the brief:
  * left to right, no BODMAS
  * M+ / M- right after a product adds / subtracts that product
    (a plain number followed by M+ adds that number: standard behaviour)
  * MRC once recalls memory, MRC twice clears it
  * GT adds every "=" result (modelled, but the plan does not rely on it)
  * constant multiplier: after "3000 x 5 =", typing "4 =" gives 12000
  * no x^2 key (squares are typed as  a x a)
"""
from fractions import Fraction as F
from math import factorial as f
import sys

FAILS = []


def check(label, got, want):
    ok = (got == want)
    print(("PASS " if ok else "FAIL ") + f"{label}: got {got}, want {want}")
    if not ok:
        FAILS.append(label)


# ---------------------------------------------------------------- MJ-12D model
class MJ12D:
    def __init__(self):
        self.mem = F(0)
        self.gt = F(0)
        self.reset()

    def reset(self):  # AC
        self.acc = None      # left operand
        self.op = None       # pending operator
        self.entry = None    # number being typed / shown
        self.display = F(0)
        self.k = None        # (op, constant) for constant calculation
        self.last_mrc = False
        self.just_equal = False

    @staticmethod
    def apply(a, op, b):
        return {"+": a + b, "-": a - b, "x": a * b, "/": a / b}[op]

    def finish(self):
        """Complete the pending operation (used by = and by M+/M-)."""
        if self.op is not None and self.entry is not None:
            a, b, op = self.acc, self.entry, self.op
            res = self.apply(a, op, b)
            # Casio rule: x keeps the FIRST number as constant, others keep the second
            self.k = (op, a) if op == "x" else (op, b)
        elif self.op is None and self.entry is not None and self.just_equal and self.k:
            op, c = self.k  # constant calculation: "4 =" after "3000 x 5 ="
            res = c * self.entry if op == "x" else self.apply(self.entry, op, c)
        else:
            res = self.entry if self.entry is not None else self.display
        self.display, self.acc, self.op, self.entry = res, None, None, None
        return res

    def press(self, key):
        mrc = False
        if key == "AC":
            self.reset()
            return
        if key.replace(".", "", 1).isdigit():
            self.entry = F(key)
            self.display = self.entry
        elif key in "+-x/":
            if self.op is not None and self.entry is not None:
                self.acc = self.apply(self.acc, self.op, self.entry)
            elif self.entry is not None:
                self.acc = self.entry
            else:
                self.acc = self.display
            self.display = self.acc
            self.op, self.entry = key, None
            self.just_equal = False
        elif key == "=":
            res = self.finish()
            self.gt += res
            self.just_equal = True
            return
        elif key in ("M+", "M-"):
            res = self.finish()
            self.mem += res if key == "M+" else -res
            self.just_equal = False
        elif key == "MRC":
            mrc = True
            if self.last_mrc:
                self.mem = F(0)
            else:
                self.entry = self.mem
                self.display = self.mem
        else:
            raise ValueError(key)
        self.last_mrc = mrc


def run(seq, calc=None):
    """seq: keys separated by spaces. Returns (calc, list of displays after each '=' / MRC)."""
    c = calc or MJ12D()
    shown = []
    for key in seq.split():
        c.press(key)
        if key in ("=", "MRC"):
            shown.append(c.display)
    return c, shown


def key_check(label, seq, want):
    _, shown = run(seq)
    got = shown[-1]
    check(f"[keys] {label}  <{seq}>", got, F(want))


# ---------------------------------------------------------------- 0. warm-up
key_check("Warm-up trap: 2 + 3 x 4 = shows 20 (no BODMAS)", "AC 2 + 3 x 4 =", 20)
key_check("Warm-up: memory 3x4 + 5x6", "AC MRC MRC 3 x 4 M+ 5 x 6 M+ MRC", 42)
_, s = run("AC 3000 x 5 = 4 =")
check("[keys] Warm-up constant: 3000 x 5 = then 4 =", s, [F(15000), F(12000)])
# MRC twice really clears
c, _ = run("AC MRC MRC 7 M+ MRC MRC")
check("[keys] MRC twice clears memory", c.mem, F(0))

# ---------------------------------------------------------------- 1. COST
C = lambda x: 1500 + 30 * x + x * x
check("Cost P1 C(20)", C(20), 2500)
check("Cost P1 AC(20)", F(C(20), 20), 125)
check("Cost P1 MC(20)=30+2x", 30 + 2 * 20, 70)
check("Cost P1 C(21)", C(21), 2571)
check("Cost P1 21st unit", C(21) - C(20), 71)
key_check("Cost P1 C(20)", "AC MRC MRC 20 x 20 M+ 30 x 20 M+ 1500 M+ MRC", 2500)
key_check("Cost P1 AC(20)", "AC 2500 / 20 =", 125)
key_check("Cost P1 AC(20) by terms", "AC 1500 / 20 + 30 + 20 =", 125)
key_check("Cost P1 MC(20)", "AC 2 x 20 + 30 =", 70)
key_check("Cost TRAP 30 + 2 x 20 = gives 640", "AC 30 + 2 x 20 =", 640)
key_check("Cost P1 C(21)", "AC MRC MRC 21 x 21 M+ 30 x 21 M+ 1500 M+ MRC", 2571)
key_check("Cost P1 21st unit", "AC 2571 - 2500 =", 71)

C2 = lambda x: 800 + 20 * x + 2 * x * x
check("Cost P2 C(10)", C2(10), 1200)
check("Cost P2 AC(10)", F(C2(10), 10), 120)
check("Cost P2 MC(10)=20+4x", 20 + 4 * 10, 60)
check("Cost P2 C(11)", C2(11), 1262)
check("Cost P2 11th unit", C2(11) - C2(10), 62)
key_check("Cost P2 C(10)", "AC MRC MRC 2 x 10 x 10 M+ 20 x 10 M+ 800 M+ MRC", 1200)
key_check("Cost P2 AC(10)", "AC 1200 / 10 =", 120)
key_check("Cost P2 MC(10)", "AC 4 x 10 + 20 =", 60)
key_check("Cost P2 C(11)", "AC MRC MRC 2 x 11 x 11 M+ 20 x 11 M+ 800 M+ MRC", 1262)
key_check("Cost P2 MC trap check 20 + 4 x 10 would give 240", "AC 20 + 4 x 10 =", 240)
key_check("Cost P2 11th unit", "AC 1262 - 1200 =", 62)

# ---------------------------------------------------------------- 2. AP
mult = [k for k in range(251, 1000) if k % 3 == 0]
check("AP P1 first term", mult[0], 252)
check("AP P1 last term", mult[-1], 999)
check("AP P1 n", len(mult), 250)
check("AP P1 sum", sum(mult), 156375)
key_check("AP P1 250/3", "AC 250 / 3 =", F(250, 3))
key_check("AP P1 first term 84x3", "AC 84 x 3 =", 252)
key_check("AP P1 1000/3", "AC 1000 / 3 =", F(1000, 3))
key_check("AP P1 last term 333x3", "AC 333 x 3 =", 999)
key_check("AP P1 n", "AC 999 - 252 / 3 + 1 =", 250)
key_check("AP P1 sum", "AC 252 + 999 x 250 / 2 =", 156375)

m5 = [k for k in range(101, 1000) if k % 5 == 0]
check("AP P2 first", m5[0], 105)
check("AP P2 last", m5[-1], 995)
check("AP P2 n", len(m5), 179)
check("AP P2 sum", sum(m5), 98450)
key_check("AP P2 n", "AC 995 - 105 / 5 + 1 =", 179)
key_check("AP P2 sum", "AC 105 + 995 x 179 / 2 =", 98450)

# ---------------------------------------------------------------- 3. SYD
def syd(amount, n):
    s = n * (n + 1) // 2
    return s, [F(amount * (n - k), s) for k in range(n)]

s, d = syd(45000, 5)
check("SYD P1 sum of years", s, 15)
check("SYD P1 yearly", d, [15000, 12000, 9000, 6000, 3000])
check("SYD P1 total", sum(d), 45000)
check("SYD P1 book values (amount part)", [45000 - sum(d[:k + 1]) for k in range(5)], [30000, 18000, 9000, 3000, 0])
key_check("SYD P1 sum of years", "AC 5 + 4 + 3 + 2 + 1 =", 15)
key_check("SYD P1 per-unit", "AC 45000 / 15 =", 3000)
_, s5 = run("AC 3000 x 5 = 4 = 3 = 2 = 1 =")
check("[keys] SYD P1 constant multiplier <AC 3000 x 5 = 4 = 3 = 2 = 1 =>", s5, [15000, 12000, 9000, 6000, 3000])
key_check("SYD P1 check total", "AC 15000 + 12000 + 9000 + 6000 + 3000 =", 45000)

s, d = syd(100000, 4)
check("SYD P2 amount", 110000 - 10000, 100000)
check("SYD P2 sum of years", s, 10)
check("SYD P2 yearly", d, [40000, 30000, 20000, 10000])
key_check("SYD P2 amount", "AC 110000 - 10000 =", 100000)
key_check("SYD P2 sum", "AC 4 + 3 + 2 + 1 =", 10)
key_check("SYD P2 per-unit", "AC 100000 / 10 =", 10000)
_, s4 = run("AC 10000 x 4 = 3 = 2 = 1 =")
check("[keys] SYD P2 constant multiplier <AC 10000 x 4 = 3 = 2 = 1 =>", s4, [40000, 30000, 20000, 10000])

# ---------------------------------------------------------------- 4. CONSUMER'S SURPLUS
def integral(coeffs, x0):
    """coeffs: {power: coefficient}; exact integral from 0 to x0."""
    return sum(F(c) * F(x0) ** (p + 1) / (p + 1) for p, c in coeffs.items())

def cs(coeffs, x0):
    p0 = sum(F(c) * F(x0) ** p for p, c in coeffs.items())
    return p0, integral(coeffs, x0), integral(coeffs, x0) - p0 * x0

p0, I, val = cs({0: 20, 1: -2, 2: -1}, 3)
check("CS P1 p0", p0, 5)
check("CS P1 integral 0..3", I, 42)
check("CS P1 CS", val, 27)
shortcut = lambda b, c, x0: F(b) * x0 ** 2 / 2 + F(2 * c) * x0 ** 3 / 3
check("CS P1 shortcut b x0^2/2 + 2c x0^3/3", shortcut(2, 1, 3), 27)
p0v, _, valv = cs({0: 35, 1: -2, 2: -1}, 3)
check("CS video example p=35-2x-x^2 p0", p0v, 20)
check("CS video example CS", valv, 27)
# shortcut is independent of a: test many a, b, c, x0
ok = all(cs({0: a, 1: -b, 2: -cc}, x0)[2] == shortcut(b, cc, x0)
         for a in (10, 20, 35, 100) for b in (0, 1, 2, 8) for cc in (0, 1, 2) for x0 in (1, 2, 3, 5))
check("CS shortcut identity holds for 192 cases", ok, True)
key_check("CS P1 p0", "AC MRC MRC 20 M+ 2 x 3 M- 3 x 3 M- MRC", 5)
key_check("CS P1 term 20x", "AC 20 x 3 =", 60)
key_check("CS P1 term x^2", "AC 3 x 3 =", 9)
key_check("CS P1 term x^3/3", "AC 3 x 3 x 3 / 3 =", 9)
key_check("CS P1 p0*x0", "AC 5 x 3 =", 15)
key_check("CS P1 final chain", "AC 60 - 9 - 9 - 15 =", 27)
key_check("CS P1 shortcut part 1", "AC 2 x 3 x 3 / 2 =", 9)
key_check("CS P1 shortcut part 2", "AC 2 x 3 x 3 x 3 / 3 =", 18)
key_check("CS P1 shortcut total", "AC 9 + 18 =", 27)

x0 = F(100 - 4, 8)
check("CS P2 x0 from 4 = 100 - 8x", x0, 12)
p0, I, val = cs({0: 100, 1: -8}, 12)
check("CS P2 p0", p0, 4)
check("CS P2 integral 0..12", I, 624)
check("CS P2 CS", val, 576)
check("CS P2 triangle check 1/2 x 12 x 96", F(1, 2) * 12 * 96, 576)
check("CS P2 shortcut (b=8,c=0)", shortcut(8, 0, 12), 576)
key_check("CS P2 x0", "AC 100 - 4 / 8 =", 12)
key_check("CS P2 term 100x", "AC 100 x 12 =", 1200)
key_check("CS P2 term 4x^2", "AC 4 x 12 x 12 =", 576)
key_check("CS P2 p0*x0", "AC 4 x 12 =", 48)
key_check("CS P2 final chain", "AC 1200 - 576 - 48 =", 576)
key_check("CS P2 shortcut", "AC 8 x 12 x 12 / 2 =", 576)

# ---------------------------------------------------------------- 5. ARRANGEMENTS
from collections import Counter

def arrangements(word):
    n = f(len(word))
    for v in Counter(word).values():
        n //= f(v)
    return n

def vowels_together(word):
    vow = [ch for ch in word if ch in "AEIOU"]
    con = [ch for ch in word if ch not in "AEIOU"]
    outer = f(len(con) + 1)
    for v in Counter(con).values():
        outer //= f(v)
    inner = f(len(vow))
    for v in Counter(vow).values():
        inner //= f(v)
    return outer, inner, outer * inner

check("ARR MATHEMATICS letters", len("MATHEMATICS"), 11)
check("ARR MATHEMATICS repeats", sorted(v for v in Counter("MATHEMATICS").values() if v > 1), [2, 2, 2])
check("ARR MATHEMATICS", arrangements("MATHEMATICS"), 4989600)
check("ARR MATHEMATICS vowels together", vowels_together("MATHEMATICS"), (10080, 12, 120960))
check("ARR ACCOUNTANT letters", len("ACCOUNTANT"), 10)
check("ARR ACCOUNTANT repeats", sorted(v for v in Counter("ACCOUNTANT").values() if v > 1), [2, 2, 2, 2])
check("ARR ACCOUNTANT", arrangements("ACCOUNTANT"), 226800)
check("ARR ACCOUNTANT vowels together", vowels_together("ACCOUNTANT"), (630, 12, 7560))
key_check("ARR MATHEMATICS", "AC 11 x 10 x 9 x 8 x 7 x 6 x 5 x 4 x 3 x 2 / 8 =", 4989600)
key_check("ARR MATHEMATICS vowels together", "AC 8 x 7 x 6 x 5 x 4 x 3 x 2 / 4 x 12 =", 120960)
key_check("ARR ACCOUNTANT", "AC 10 x 9 x 8 x 7 x 6 x 5 x 4 x 3 x 2 / 16 =", 226800)
key_check("ARR ACCOUNTANT vowels together", "AC 7 x 6 x 5 x 4 x 3 x 2 / 8 x 12 =", 7560)
check("ARR 11! fits 12-digit display", len(str(f(11))) <= 12, True)

print()
print("ALL PASS" if not FAILS else f"{len(FAILS)} FAIL(S): {FAILS}")
sys.exit(1 if FAILS else 0)
