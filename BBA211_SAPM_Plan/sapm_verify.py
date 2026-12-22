# Checks every number printed in "BBA211 SAPM Answer Sheet". Run: python3 sapm_verify.py
from fractions import Fraction as F
import math
ok = []
def chk(name, got, want, tol=0.006):
    good = abs(float(got) - float(want)) <= tol
    ok.append(good); print(('PASS' if good else 'FAIL'), name, round(float(got), 4), 'want', want)

# A. CAPM required return (MBA MS-225 Feb 2023 Q5a): Rf 3%, market risk premium 5%
chk('CAPM Dell beta 1.2', 3 + 1.2*5, 9); chk('CAPM General Mills beta 0.8', 3 + 0.8*5, 7)

# B. Megatron (BBA-310 Jun 2024 Q4a)
k = 8 + 1.6*(13-8); chk('Megatron k %', k, 16)
D1 = 2.60*1.08; chk('Megatron D1', D1, 2.808)
P0 = D1/((k-8)/100); chk('Megatron P0', P0, 35.10)
chk('Megatron rise %', (P0-30)/30*100, 17.0)

# C. Over/under valued (MS-225 Q7b): Rf 10, Rm 14
for s, act, b, req in [('U', 20, 0.85, 13.4), ('N', 25, 1.25, 15.0), ('D', 3.4, -0.20, 9.2)]:
    r = 10 + b*(14-10); chk(f'SML required {s}', r, req); chk(f'alpha {s}', act - r, act - req)

# D. MS-225 Q6: D1 1, g 10%, P 20
chk('Expected return %', (1/20 + 0.10)*100, 15); chk('New price at 13%', 1/(0.13-0.10), 33.33)
# MS-225 Q8a: D1 5, g 10%, P 100
chk('Cost of equity %', (5/100 + 0.10)*100, 15)

# E. Two stocks, recession p=1/3, boom p=2/3 (MS-225 Q1)
p = [F(1,3), F(2,3)]; A = [6, 10]; B = [40, -2]
EA = sum(pi*a for pi, a in zip(p, A)); EB = sum(pi*b for pi, b in zip(p, B))
chk('E(A)', EA, 8.67, 0.01); chk('E(B)', EB, 12)
VA = sum(pi*(a-EA)**2 for pi, a in zip(p, A)); VB = sum(pi*(b-EB)**2 for pi, b in zip(p, B))
chk('Var A', VA, 3.56, 0.01); chk('SD A', math.sqrt(VA), 1.89, 0.01)
chk('Var B', VB, 392); chk('SD B', math.sqrt(VB), 19.80, 0.01)
chk('E(P) 50/50', (EA+EB)/2, 10.33, 0.01); chk('E(P) 10/90', F(1,10)*EA + F(9,10)*EB, 11.67, 0.01)
cov = sum(pi*(a-EA)*(b-EB) for pi, a, b in zip(p, A, B)); chk('Cov AB', cov, -37.33, 0.01)
chk('Corr AB', cov/math.sqrt(VA*VB), -1.0)
vp = F(1,4)*VA + F(1,4)*VB + 2*F(1,4)*cov; chk('Var P (cov method)', vp, 80.22, 0.01)
Rp = [F(1,2)*a + F(1,2)*b for a, b in zip(A, B)]; chk('Rp recession', Rp[0], 23); chk('Rp boom', Rp[1], 4)
vp2 = sum(pi*(r-(EA+EB)/2)**2 for pi, r in zip(p, Rp)); chk('Var P (direct)', vp2, 80.22, 0.01)
chk('SD P', math.sqrt(vp), 8.96, 0.01)
chk('CV A', math.sqrt(VA)/EA, 0.22, 0.01); chk('CV B', math.sqrt(VB)/EB, 1.65, 0.01)

# F. Sharpe / Treynor / Jensen practice: Rf 6, Rm 12
for n, R, sd, b, sh, tr, je in [('X', 15, 20, 1.5, 0.45, 6.0, 0.0), ('Y', 13, 10, 0.8, 0.70, 8.75, 2.2)]:
    chk(f'Sharpe {n}', (R-6)/sd, sh); chk(f'Treynor {n}', (R-6)/b, tr); chk(f'Jensen {n}', R-(6+b*(12-6)), je)

# G. Bond value: F 1000, coupon 10%, 3 yrs, k 12%
pv = 100/1.12 + 100/1.12**2 + 1100/1.12**3; chk('Bond value', pv, 951.96, 0.01)
chk('PVIFA 12%,3', sum(1/1.12**t for t in (1,2,3)), 2.4018, 0.0001); chk('PVIF 12%,3', 1/1.12**3, 0.7118, 0.0001)
chk('Bond value via tables', 100*2.4018 + 1000*0.7118, 951.98, 0.01)
# H. YTM approx: F 1000, C 100, n 5, P 950
chk('YTM approx %', (100 + (1000-950)/5)/((1000+950)/2)*100, 11.28, 0.01)
# I. NAV
chk('NAV', (52+3-5)/4, 12.5)
# J. HPR
chk('HPR %', (5 + 110 - 100)/100*100, 15)
# K. Two-asset portfolio with correlation
Rp2 = 0.6*12 + 0.4*18; chk('Rp', Rp2, 14.4)
v = 0.6**2*10**2 + 0.4**2*16**2 + 2*0.6*0.4*0.5*10*16; chk('Var', v, 115.36); chk('SD', math.sqrt(v), 10.74, 0.01)
# L. P/E
chk('Price from P/E', 8*15, 120)
# M. Minimum-risk weight for the same two assets
covAB = 0.5*10*16; wA = (16**2 - covAB)/(10**2 + 16**2 - 2*covAB); chk('Min-risk wA = 176/196', wA, 0.898, 0.001)
# N. Zero-coupon bond price: F 1000, 5 yrs, 8%
chk('Zero-coupon price', 1000/1.08**5, 680.58, 0.01)
# 80/20 page examples
chk('80/20 CAPM example 6+1.5*6', 6 + 1.5*(12-6), 15)
chk('80/20 Gordon D1', 2.60*1.08, 2.808)
chk('80/20 Gordon P0', 2.60*1.08/(0.16-0.08), 35.10)
print('ALL PASS' if all(ok) else 'SOME FAIL', len(ok), 'checks')
# O. MS-225 A-to-E table: Rf (T-bills) 9, Rm (NIFTY) 13
res = []
for s, act, b, req in [('A',33,1.7,15.8),('B',13,1.4,14.6),('C',26,1.1,13.4),('D',12,0.95,12.8),('E',21,1.05,13.2)]:
    r = 9 + b*4; chk(f'A-E required {s}', r, req); res.append((s, 'under' if act > r else 'over'))
print(res)
print('ALL PASS' if all(ok) else 'SOME FAIL', len(ok), 'checks')
