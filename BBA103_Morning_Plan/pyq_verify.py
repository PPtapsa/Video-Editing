"""Solves and checks EVERY question of the last three BBA103 papers (Jan 2024,
Dec 2024, Dec 2025-Jan 2026) with sympy, so the PYQ analysis quotes only
checked answers.  Run:  python3 pyq_verify.py   (exit 1 on any FAIL)
"""
import sys
from math import comb, factorial as f
from collections import Counter
import sympy as sp

x, y, t, n, k = sp.symbols("x y t n k", real=True)
FAILS = []


def check(label, got, want):
    ok = sp.simplify(sp.sympify(got) - sp.sympify(want)) == 0 if not isinstance(got, (list, tuple, dict, bool)) else got == want
    print(("PASS " if ok else "FAIL ") + f"{label}: {got}" + ("" if ok else f"   (want {want})"))
    if not ok:
        FAILS.append(label)


def arrangements(word):
    r = f(len(word))
    for v in Counter(word).values():
        r //= f(v)
    return r


def perm_count(letters):
    r = f(len(letters))
    for v in Counter(letters).values():
        r //= f(v)
    return r


VOW = set("AEIOU")

# ===================================================== UNIT I
print("--- Induction (Jan24 Q1a, Dec24 Q3: cubes; Jan26 Q1a: naturals)")
check("1^3+..+n^3 = (n(n+1)/2)^2 for n=1..60", all(sum(i**3 for i in range(1, m + 1)) == (m * (m + 1) // 2) ** 2 for m in range(1, 61)), True)
check("1+..+n = n(n+1)/2 for n=1..60", all(sum(range(1, m + 1)) == m * (m + 1) // 2 for m in range(1, 61)), True)
# the induction step itself (algebra that must be shown)
check("step cubes: (k(k+1)/2)^2 + (k+1)^3 = ((k+1)(k+2)/2)^2", sp.expand((k*(k+1)/2)**2 + (k+1)**3 - ((k+1)*(k+2)/2)**2), 0)
check("step naturals: k(k+1)/2 + (k+1) = (k+1)(k+2)/2", sp.expand(k*(k+1)/2 + (k+1) - (k+1)*(k+2)/2), 0)

print("--- AP")
check("Jan24/Jan26 Q1b first term: a + 6*3 = 11 -> a", 11 - 6 * 3, -7)
m3 = [v for v in range(251, 1000) if v % 3 == 0]
check("Jan24 Q8b / Dec24 Q1d / Jan26 Q8b sum (250,1000) div by 3", sum(m3), 156375)
a_, d_ = sp.symbols("a d")
sol = sp.solve([5 * a_ - 35, sum((a_ + i * d_) ** 2 for i in range(-2, 3)) - 285], [a_, d_])
check("Dec24 Q1h five numbers in AP (sum 35, squares 285)", sorted({tuple(sorted(int(s[0] + i * s[1]) for i in range(-2, 3))) for s in sol}), [(3, 5, 7, 9, 11)])

print("--- Permutations & combinations")
check("Dec24 Q1a MATHEMATICS", arrangements("MATHEMATICS"), 4989600)
check("Jan26 Q2b ACCOUNTANT", arrangements("ACCOUNTANT"), 226800)
w = "ACCOUNTANT"
vt = perm_count([c for c in w if c not in VOW] + ["#"]) * perm_count([c for c in w if c in VOW])
check("Jan26 Q2b ACCOUNTANT vowels together", vt, 7560)
w = "EXAMINATION"
check("Jan24 Q2b EXAMINATION all", arrangements(w), 4989600)
cons = [c for c in w if c not in VOW]
vows = [c for c in w if c in VOW]
gap = perm_count(cons) * comb(len(cons) + 1, len(vows)) * perm_count(vows)
check("Jan24 Q2b EXAMINATION no two vowels together (gap method)", gap, 10800)
check("  consonants X M N T N -> 5!/2!", perm_count(cons), 60)
check("  gaps C(6,6)", comb(6, 6), 1)
check("  vowels E A I A I O -> 6!/(2!2!)", perm_count(vows), 180)
check("Jan26 Q2a 8 persons round table (8-1)!", f(7), 5040)
check("Jan26 Q2a two particular together 6! x 2", f(6) * 2, 1440)
check("Jan24 Q2a 6 of 10 (two groups of 5), >=2 each", sum(comb(5, i) * comb(5, 6 - i) for i in range(2, 5)), 200)
check("Dec24 Q1b committee of 5, >=1 lady (7 gents, 4 ladies)", comb(11, 5) - comb(7, 5), 441)
check("Dec24 Q1g 11 from 12", comb(12, 11), 12)
check("Dec24 Q1g include captain C(11,10)", comb(11, 10), 11)
check("Dec24 Q1g exclude captain C(11,11)", comb(11, 11), 1)

# ===================================================== UNIT II
print("--- Matrices")
A = sp.Matrix([[5, 3, 1], [2, -1, 2], [4, 1, 3]])
lhs = A**3 - 7 * A**2 - 5 * A + 13 * sp.eye(3)
check("Jan24/Jan26 Q5b A^3-7A^2-5A+13I = O for A=[5 3 1;2 -1 2;4 1 3]", lhs == sp.zeros(3), True)
charpoly = A.charpoly(x).as_expr()
print("     (note) true characteristic polynomial:", sp.expand(charpoly))
B = sp.Matrix([[2, -1, 1], [-1, 2, -1], [1, -1, 2]])
check("Dec24 Q2 A^3-6A^2+9A-4I = O", B**3 - 6 * B**2 + 9 * B - 4 * sp.eye(3) == sp.zeros(3), True)
check("Dec24 Q2 A^-1 = (A^2-6A+9I)/4", (B**2 - 6 * B + 9 * sp.eye(3)) / 4 == B.inv(), True)
X, Y, Z = sp.symbols("X Y Z")
check("Jan24 Q5a / Dec24 Q6 Gauss-Jordan x+2y+3z=1, x+3y+5z=2, 2x+5y+9z=3",
      sp.solve([X + 2*Y + 3*Z - 1, X + 3*Y + 5*Z - 2, 2*X + 5*Y + 9*Z - 3], [X, Y, Z]), {X: -1, Y: 1, Z: 0})
check("Jan26 Q5a Cramer x-4y-z=11, 2x-5y+2z=39, -3x+2y+z=1",
      sp.solve([X - 4*Y - Z - 11, 2*X - 5*Y + 2*Z - 39, -3*X + 2*Y + Z - 1], [X, Y, Z]), {X: -1, Y: -5, Z: 8})
print("     Cramer solution:", sp.solve([X - 4*Y - Z - 11, 2*X - 5*Y + 2*Z - 39, -3*X + 2*Y + Z - 1], [X, Y, Z]))
# Input-output Dec24 Q4
T = sp.Matrix([[16, 20], [8, 40]])
gross = sp.Matrix([16 + 20 + 4, 8 + 40 + 32])
Atech = sp.Matrix(2, 2, lambda i, j: T[i, j] / gross[j])
Xout = (sp.eye(2) - Atech).inv() * sp.Matrix([18, 44])
check("Dec24 Q4 input-output gross output for D=(18,44)", list(Xout), [80, 120])
# SYD Jan24/Jan26 Q8a
w5 = sp.Matrix([5, 4, 3, 2, 1]) / 15
D = w5 * sp.Matrix([[45000, 30000]])
check("Jan24/Jan26 Q8a SYD matrix (5x1)(1x2)", D.tolist(), [[15000, 10000], [12000, 8000], [9000, 6000], [6000, 4000], [3000, 2000]])
check("  column totals", [sum(D[:, 0]), sum(D[:, 1])], [45000, 30000])

# ===================================================== UNIT III
print("--- Differential calculus")
C = 1500 + 30 * x + x**2
check("cost AC(x)", sp.simplify(C / x), 1500 / x + 30 + x)
check("cost MC(x)", sp.diff(C, x), 30 + 2 * x)
check("cost MC(20)", sp.diff(C, x).subs(x, 20), 70)
check("cost 21st unit C(21)-C(20)", C.subs(x, 21) - C.subs(x, 20), 71)
u = 5 + 7 * x + x**3
check("chain rule y=sqrt(5+7x+x^3)", sp.diff(sp.sqrt(u), x), (7 + 3 * x**2) / (2 * sp.sqrt(u)))
F = x**3 + y**3 - x * y
check("implicit x^3+y^3=xy: dy/dx", sp.simplify(sp.idiff(F, y, x) - (y - 3 * x**2) / (3 * y**2 - x)), 0)
# the plan's clip (7gKRqoOeyPA) solves x^3 + y^3 = 3xy; its answer (y - x^2)/(y^2 - x) must be right too
G = x**3 + y**3 - 3 * x * y
check("clip variant x^3+y^3=3xy: dy/dx", sp.simplify(sp.idiff(G, y, x) - (y - x**2) / (y**2 - x)), 0)
# AP first term listed as -7, -4, ..., 11 in the plan
check("AP -7 + 6*3 = 11", -7 + 6 * 3, 11)
# SYD clip's own numbers: 35,000 over 4 years -> 14000, 10500, 7000, 3500
check("SYD clip M2 numbers", [35000 * k // 10 for k in (4, 3, 2, 1)], [14000, 10500, 7000, 3500])
# CS clip: p = 35 - 2x - x^2 at x = 3 -> 27
X = sp.symbols("X")
check("CS clip p=35-2x-x^2 at x=3", sp.integrate(35 - 2 * X - X**2, (X, 0, 3)) - (35 - 6 - 9) * 3, 27)
# cost clip: C = 1500 + 5x + 0.01x^2 -> C(200)=2900, MC(200)=9, C(201)-C(200)=9.01
Cc = lambda q: sp.Rational(1500) + 5 * q + sp.Rational(1, 100) * q**2
check("cost clip C(200)", Cc(200), 2900)
check("cost clip MC(200)", sp.diff(Cc(X), X).subs(X, 200), 9)
check("cost clip 201st unit", Cc(201) - Cc(200), sp.Rational(901, 100))
xt = (1 - t) / (1 + t)
yt = 2 * t**3 + 4**t
dydx = sp.diff(yt, t) / sp.diff(xt, t)
check("Dec24 Q7(ii) parametric dy/dx = -(6t^2+4^t log4)(1+t)^2/2", sp.simplify(dydx + (6 * t**2 + 4**t * sp.log(4)) * (1 + t)**2 / 2), 0)


def absmaxmin(fx, lo, hi):
    crit = [c for c in sp.solve(sp.diff(fx, x), x) if c.is_real and lo <= c <= hi]
    pts = [lo, hi] + crit
    vals = {p: fx.subs(x, p) for p in pts}
    return max(vals.values()), min(vals.values()), sorted(crit)


check("Jan24 Q4b 2x^2-8x+1 on [0,3] (max,min,crit)", absmaxmin(2*x**2 - 8*x + 1, 0, 3), (1, -7, [2]))
check("Jan26 Q4b 1-6x-x^2 on [0,4] (max,min,crit)", absmaxmin(1 - 6*x - x**2, 0, 4), (1, -39, []))
check("Dec24 Q1f 3x^4-2x^3-6x^2+6x+1 on [0,2] (max,min,crit)", absmaxmin(3*x**4 - 2*x**3 - 6*x**2 + 6*x + 1, 0, 2), (21, 1, [sp.Rational(1, 2), 1]))

# ===================================================== UNIT IV
print("--- Integral calculus")
check("CS p=20-2x-x^2, x0=3", sp.integrate(20 - 2*x - x**2, (x, 0, 3)) - 5 * 3, 27)
check("CS p=100-8x, p0=4 (x0=12)", sp.integrate(100 - 8*x, (x, 0, 12)) - 4 * 12, 576)
check("Area y=x^2, x=2..3", sp.integrate(x**2, (x, 2, 3)), sp.Rational(19, 3))
check("Area between y=x^2 and y=x", sp.integrate(x - x**2, (x, 0, 1)), sp.Rational(1, 6))
check("int x log x = x^2/2 log x - x^2/4", sp.simplify(sp.diff(x**2 / 2 * sp.log(x) - x**2 / 4, x) - x * sp.log(x)), 0)
check("int log x/sqrt x = 2 sqrt x log x - 4 sqrt x", sp.simplify(sp.diff(2 * sp.sqrt(x) * sp.log(x) - 4 * sp.sqrt(x), x) - sp.log(x) / sp.sqrt(x)), 0)
TR = sp.integrate(15 - 2*x - x**2, x)
check("Jan24 Q7b TR", TR, 15*x - x**2 - x**3/3)
check("Jan24 Q7b demand p = TR/x", sp.simplify(TR / x), 15 - x - x**2/3)
check("Jan24 Q7b max revenue at x=3", (sp.solve(15 - 2*x - x**2, x), TR.subs(x, 3)), ([-5, 3], 27))
Cx = sp.integrate(3 * sp.sqrt(3*x + 4), x)
kc = 2 - Cx.subs(x, 0)
check("Jan26 Q7b AC(7) with MC=3(3x+4)^(1/2), FC=2", sp.simplify((Cx + kc).subs(x, 7) / 7), sp.Rational(80, 7))
ps = sp.Rational(2, 5) * sp.exp(4) * 2 - sp.integrate(sp.Rational(2, 5) * sp.exp(2*x), (x, 0, 2))
check("Dec24 Q1c producer surplus = 0.6e^4 + 0.2", sp.simplify(ps - (sp.Rational(3, 5) * sp.exp(4) + sp.Rational(1, 5))), 0)
print("     PS numeric:", sp.N(ps, 6))
lab = sp.integrate(1000 * x**sp.Rational(-1, 2), (x, 35, 60))
print("     Dec24 Q8 labour hours 2000(sqrt60 - sqrt35):", sp.N(lab, 6))
check("Dec24 Q8 labour hours = 2000(sqrt60-sqrt35)", sp.simplify(lab - 2000 * (sp.sqrt(60) - sp.sqrt(35))), 0)

print()
print("ALL PASS" if not FAILS else f"{len(FAILS)} FAIL(S): {FAILS}")
sys.exit(1 if FAILS else 0)
