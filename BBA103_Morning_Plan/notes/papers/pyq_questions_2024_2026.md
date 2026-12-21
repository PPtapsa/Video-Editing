# BBA103 Business Mathematics: the last three end-term papers

Source: unofficial scanned copies on ggsipuonline.com (`/papers/bba-1-sem-business-mathematics-bba-103-{jan-2024,dec-2024,jan-2026}.pdf`, read 21 Dec 2026).
- The scans were read as text. Where the scan text was garbled, I used the site's typed question list (`/answer/bba-1-sem-business-mathematics/`) to fix the wording.
  - One example: the scan of Q3(b) reads like "x² + y² = xy", but the paper actually says **x³ + y³ = xy**.
- Every answer below was checked in `pyq_verify.py` (53 checks, ALL PASS).
- None of the papers is labelled "reappear". All three say "END TERM EXAMINATION, FIRST SEMESTER [BBA]", 60 marks, 3 hours.

## Layout A: Jan 2024 and Dec 2025–Jan 2026 (the latest paper)
"Attempt any five questions." There are 8 questions, each split as (a) 6 marks + (b) 6 marks.

| Q | Jan 2024 | Dec 2025–Jan 2026 | Same? |
|---|---|---|---|
| 1(a) | Induction: 1³+…+n³ = [n(n+1)/2]² | Induction: 1+2+…+n = n(n+1)/2 | same type |
| 1(b) | AP: d = 3, 7th term 11, first term? → **−7** | identical | **identical** |
| 2(a) | 10 questions in 2 groups of 5, answer 6 with at least 2 from each → 200 | 8 persons at a round table → 5040; two particular persons together → 1440 | different |
| 2(b) | EXAMINATION: all → 4,989,600; no two vowels together → 10,800 | ACCOUNTANT: all → 226,800; vowels together → 7,560 | same type |
| 3(a) | y = √u, u = 5 + 7x + x³ → (7 + 3x²)/(2√(5+7x+x³)) | identical | **identical** |
| 3(b) | x³ + y³ = xy → dy/dx = (y − 3x²)/(3y² − x) | identical | **identical** |
| 4(a) | C = 1500 + 30x + x²: AC, MC, MC(20) = 70, 21st unit = 71 | identical | **identical** |
| 4(b) | abs max/min 2x² − 8x + 1 on [0,3] → max 1, min −7 | abs max/min 1 − 6x − x² on [0,4] → max 1, min −39 | same type |
| 5(a) | Gauss–Jordan: x+2y+3z=1, x+3y+5z=2, 2x+5y+9z=3 → (−1, 1, 0) | Cramer: x−4y−z=11, 2x−5y+2z=39, −3x+2y+z=1 → (−1, −5, 8) | different |
| 5(b) | A = [5 3 1; 2 −1 2; 4 1 3] satisfies A³−7A²−5A+13I = O, find A⁻¹ | identical | **identical** |
| 6(a) | CS: p = 100 − 8x at p = 4 → **576** | CS: p = 20 − 2x − x² at x = 3 → **27** | same type |
| 6(b) | Area: y = x², x-axis, x = 2 to 3 → **19/3** | identical | **identical** |
| 7(a) | ∫x log x dx; ∫log x/√x dx | identical | **identical** |
| 7(b) | MR = 15 − 2x − x²: TR, demand, max revenue (27 at x = 3) | MC = 3(3x+4)^½, FC = 2: AC at 7 units → 80/7 | different |
| 8(a) | SYD: two machines Rs 45,000 and Rs 30,000, 5 years, scrap nil, matrix notation | identical | **identical** |
| 8(b) | Sum of naturals between 250 and 1000 divisible by 3 → **1,56,375** | identical | **identical** |

**9 of 16 parts are word-for-word repeats. 4 more are the same type with new numbers.**

## Layout B: Dec 2024
"Attempt any five questions in all including Q.No.1 which is compulsory. Internal choice is indicated."

**Q1, attempt any 4 of 8 (4 × 5 = 20):**
- (a) MATHEMATICS distinct permutations → 4,989,600
- (b) Committee of 5 from 7 gents and 4 ladies, at least one lady → 441
- (c) Producer surplus, p = 0.4e^{2x}, sales 2000 (x = 2) → 0.6e⁴ + 0.2 ≈ 32.96
- (d) **Sum of naturals between 250 and 1000 divisible by 3 → 1,56,375**
- (e) **CS, p = 20 − 2x − x², demand 3 → 27**
- (f) Abs max/min of 3x⁴ − 2x³ − 6x² + 6x + 1 on [0,2] → max 21, min 1
- (g) Cricket team of 11 from 12 → 12; including the captain → 11; excluding the captain → 1
- (h) Five numbers in AP, sum 35, sum of squares 285 → 3, 5, 7, 9, 11

**Q2 to Q9: four pairs, answer one question from each pair (10 marks each):**
- Q2 Cayley–Hamilton, A = [2 −1 1; −1 2 −1; 1 −1 2] **OR** Q3 Induction, 1³ + … + n³ (10)
- Q4 Input–output: transaction matrix [16 20; 8 40], final demand (18, 44) → gross output (80, 120) **OR** Q5 **Cost: C = 1500 + 30x + x² (10)**
- Q6 Gauss–Jordan, the same system as Jan 2024 **OR** Q7 (i) y = √u, u = 5 + 7x + x³; (ii) x = (1−t)/(1+t), y = 2t³ + 4ᵗ
- Q8 Learning curve, ∫ from 35 to 60 of 1000x^(−½) dx ≈ 3659.8 hours **OR** Q9 (i) ∫x log x dx; (ii) area between y = x² and y = x → 1/6

## Older paper, context only: Feb 2023
75 marks, old scheme: Q1 is compulsory (any 5 of 7 × 5), then the rest carry 12.5 marks.
- It asked MATHEMATICS permutations, a different cubic cost function, CS + PS under pure competition, AP 20th term, and one theory part ("Define consumer and producer surplus").
- It has no AP sum (250–1000) question and no SYD question.
