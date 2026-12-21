"""Builds "BBA103 Morning 2-Hour Plan.html" (v2) from the template below.

Solutions are written as in the exam paper. Calculator keys appear only where they are a real
shortcut (boxes marked with the lightning sign), as asked.

Short markup used in the template:
  [[AC 2 + 3 x 4 =]]  -> calculator keycaps (x = times, / = divide, - = minus, M- = M minus)
  {{20}}              -> what the MJ-12D screen shows (checked by verify.py against its simulator)
Run:  python3 build_plan.py   then   python3 verify.py
"""
import re
from pathlib import Path

HERE = Path(__file__).parent
OUT = HERE / "BBA103 Morning 2-Hour Plan.html"

SHOW = {"x": "×", "/": "÷", "-": "−", "+": "+", "=": "=", "M-": "M−", "M+": "M+", "MRC": "MRC", "AC": "AC"}


def keys(m):
    out = []
    for t in m.group(1).split():
        cls = "k"
        if t in ("MRC", "M+", "M-"):
            cls += " m"
        elif t in ("x", "/", "-", "+", "="):
            cls += " op"
        out.append(f'<span class="{cls}" data-key="{t}">{SHOW.get(t, t)}</span>')
    return " ".join(out)


def scr(m):
    return f'<span class="scr">{m.group(1)}</span>'


CSS = """
  @page { size: A4; margin: 8mm 9mm 8mm 9mm; }
  * { box-sizing: border-box; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { font-family: "Inter", "Noto Sans", "DejaVu Sans", Arial, sans-serif; font-size: 11pt; line-height: 1.21; color: #1b1b1b; margin: 0; }
  h1 { font-size: 18pt; margin: 0; letter-spacing: -0.2px; }
  h2 { font-size: 13pt; margin: 0; color: #fff; padding: 2px 9px; border-radius: 5px 5px 0 0; display: flex; justify-content: space-between; align-items: baseline; }
  h2 small { font-size: 11pt; font-weight: 600; opacity: .95; }
  h3 { font-size: 11.5pt; margin: 3px 0 1px; }
  p { margin: 1.5px 0; }
  a { color: #0b4fb3; text-decoration: none; font-weight: 700; word-break: break-all; }
  .page { page-break-after: always; break-after: page; }
  .page:last-child { page-break-after: auto; break-after: auto; }
  .top { border-bottom: 3px solid #1b1b1b; padding-bottom: 3px; margin-bottom: 4px; }
  .sub { font-size: 11pt; color: #333; }
  .honest { background: #fff6d6; border-left: 4px solid #e0a800; padding: 2px 8px; margin: 3px 0 4px; }
  .choices { background: #eef3fb; border-left: 4px solid #1f5fbf; padding: 2px 8px; margin: 3px 0 4px; }
  table { border-collapse: collapse; width: 100%; }
  .tt td, .tt th { border: 1px solid #b9b9b9; padding: 2px 6px; vertical-align: top; font-size: 11pt; }
  .tt th { background: #2b2b2b; color: #fff; text-align: left; }
  .tt td:first-child { white-space: nowrap; font-weight: 700; width: 80px; }
  .tt td:last-child { white-space: nowrap; width: 74px; }
  .c1 { --c: #0f7f7a; --l: #e3f4f3; } .c2 { --c: #1f5fbf; --l: #e6eefb; }
  .c3 { --c: #6b3fb5; --l: #efe8fa; } .c4 { --c: #c4561a; --l: #fcebe0; }
  .c5 { --c: #2e7d32; --l: #e6f3e6; } .c6 { --c: #a0306e; --l: #fbe8f2; }
  .c0 { --c: #444; --l: #f1f1f1; } .cr { --c: #b3261e; --l: #fdeceb; }
  tr.c1 td, tr.c2 td, tr.c3 td, tr.c4 td, tr.c5 td, tr.c6 td { background: var(--l); }
  tr.c1 td:first-child, tr.c2 td:first-child, tr.c3 td:first-child, tr.c4 td:first-child, tr.c5 td:first-child, tr.c6 td:first-child { border-left: 6px solid var(--c); }
  .card { border: 2px solid var(--c); border-radius: 7px; margin: 0 0 5px; break-inside: avoid; }
  .card h2 { background: var(--c); }
  .body { padding: 3px 8px 4px; }
  .vid { background: var(--l); border-radius: 5px; padding: 2px 7px; margin-bottom: 2px; }
  .vid .t { font-weight: 800; color: var(--c); }
  .fx { border: 1.5px dashed var(--c); border-radius: 5px; padding: 1px 7px; margin: 2px 0; }
  .q { font-weight: 700; margin-top: 3px; }
  .q .tag { background: var(--c); color: #fff; border-radius: 4px; padding: 0 5px; margin-right: 4px; }
  .work { margin: 0 0 0 10px; }
  .ans { background: var(--l); border-left: 5px solid var(--c); padding: 0 7px; font-weight: 800; margin: 2px 0 2px; }
  .keys p { margin: 1.5px 0; }
  .k { display: inline-block; border: 1.2px solid #555; border-bottom-width: 2.2px; border-radius: 4px; padding: 0 3px; margin: 0.5px 0.2px; background: #fff; font-weight: 700; font-size: 11pt; line-height: 1.2; white-space: nowrap; }
  .k.m { background: #fff3c4; } .k.op { background: #eef0f3; }
  .scr, .res { font-weight: 800; color: var(--c); white-space: nowrap; }
  .bad { color: #b3261e; font-weight: 700; }
  .lbl { font-weight: 800; color: var(--c); }
  .two { display: grid; grid-template-columns: 1fr 1fr; gap: 0 12px; }
  .two.w { grid-template-columns: 1.1fr 0.9fr; }
  .two.w2 { grid-template-columns: 1.22fr 0.78fr; }
  .mat { display: inline-flex; align-items: center; gap: 4px; vertical-align: middle; flex-wrap: wrap; }
  .col { display: inline-block; border-left: 2px solid #222; border-right: 2px solid #222; border-radius: 4px; padding: 0 5px; text-align: center; line-height: 1.1; }
  .g2 { display: inline-grid; grid-template-columns: auto auto; gap: 0 9px; text-align: right; }
  .box { border: 3px solid var(--c); border-radius: 8px; break-inside: avoid; }
  .box h2 { background: var(--c); border-radius: 4px 4px 0 0; }
  ul { margin: 1px 0 1px 17px; padding: 0; } li { margin: 0.5px 0; }
  .note { color: #333; }
  .star { color: #c48a00; }
  .ft td { border: 1px solid #ccc; padding: 1px 5px; vertical-align: top; }
  .ft td:nth-child(odd) { font-weight: 800; white-space: nowrap; color: var(--c); }
  .sol { margin: 1px 0 0 8px; } .sol p { margin: 0.5px 0; }
  .fast { background: #fff8db; border: 1.5px solid #d9a400; border-radius: 5px; padding: 1px 7px; margin: 4px 0 1px; }
"""

V = "https://www.youtube.com/watch?v="

BODY = r"""
<!-- =============================== PAGE 1 =============================== -->
<section class="page">
  <div class="top">
    <h1>BBA103 Morning 2-Hour Plan <span style="font-size:12pt;color:#555">(v2, rebuilt from the last 3 papers)</span></h1>
    <div class="sub"><b>Business Mathematics · end-term (reappear) · 60 marks · Tue 22 Dec 2026, 10:00 AM</b> · Calculator: MJ-12D<br>
    Pass needs about 8–10 marks. <b>This plan aims for a safe 20</b>: six question types that the last papers repeated, each practised twice, safest marks first.</div>
  </div>
  <div class="honest"><b>Honest note:</b> this is a <b>prediction from the last 3 papers</b> (Jan 2024, Dec 2024, Dec 2025–Jan 2026; Feb 2023 for context). No mark is guaranteed. <b class="star">★</b> = the same question, word for word, in 2 or 3 of those papers. In the two "any 5 of 8" papers, 9 of 16 parts were word-for-word repeats.</div>
  <div class="choices"><b>Choices I made (you were asleep):</b> (1) Order = most marks per minute for a beginner. (2) Skipped on purpose: Cayley–Hamilton, Gauss–Jordan / Cramer, induction, integration by parts. They repeat too, but they are long and hard to learn from zero in 2 hours. (3) Clips are Hindi where one exists. No Hindi clip solves the exact cost, SYD, chain-rule or arrangement question, so those clips are English and use the same method. (4) YouTube could not be opened from here (blocked twice). <b>Fallback:</b> every start/stop time was checked against the video's transcript. (5) As you asked, every solution is written <b>the way you write it in the paper</b>. Calculator keys appear only where they are a real shortcut, marked <b>⚡</b>.</div>

  <table class="tt">
    <tr><th>Clock</th><th>Do exactly this</th><th>Watch</th></tr>
    <tr class="c0"><td>0:00–0:05</td><td><b>Calculator check.</b> Do the 2 tests in the grey box below. They prove the 2 tricks that the ⚡ shortcuts use.</td><td>—</td></tr>
    <tr class="c1"><td>0:05–0:20</td><td><b>① Cost function <span class="star">★</span></b> Watch → copy the formula box → write P1 → P2 yourself (cover each solution with a paper strip, then check).</td><td>5:23</td></tr>
    <tr class="c2"><td>0:20–0:35</td><td><b>② AP: sum <span class="star">★</span> + first term <span class="star">★</span></b> Same routine.</td><td>3:29</td></tr>
    <tr class="c6"><td>0:35–0:42</td><td><b>③ Chain rule <span class="star">★</span> + implicit dy/dx <span class="star">★</span></b> No numbers. Write both solutions twice.</td><td>1:46</td></tr>
    <tr class="c3"><td>0:42–1:00</td><td><b>④ Depreciation, SYD, two machines, matrix <span class="star">★</span></b> Same routine.</td><td>6:51</td></tr>
    <tr class="c4"><td>1:00–1:22</td><td><b>⑤ Consumer's surplus <span class="star">★</span> + area <span class="star">★</span></b> Same routine. Write every integration line yourself.</td><td>6:26</td></tr>
    <tr class="c0"><td>1:22–1:27</td><td><b>Break.</b> Water, stand up, walk. No phone scrolling.</td><td>—</td></tr>
    <tr class="c5"><td>1:27–1:40</td><td><b>⑥ Word arrangements</b> (asked in all 3 papers, a new word each time). Watch both clips → P1 → P2.</td><td>4:50 + 1:48</td></tr>
    <tr class="c0"><td>1:40–1:50</td><td><b>Blind mock.</b> Close the plan. On blank paper: ① P1, ② P1 + P2, ③ P1 + P2, ④ P1, ⑤ P1 + P3, ⑥ P2. Mark them. For a wrong one, re-read only that topic's formula box.</td><td>—</td></tr>
    <tr class="c0"><td>1:50–2:00</td><td><b>Last 10 minutes box</b> (page 4). Read it aloud twice. Pack the calculator, pens and admit card.</td><td>—</td></tr>
  </table>
  <p class="note" style="margin-top:2px">Total watching time: <b>30 min 33 s</b> (limit 35). Watch at normal speed. Pause only to copy a line.</p>

  <div class="card c0" style="margin-top:4px">
    <h2>MJ-12D: the 2 tricks behind every ⚡ shortcut <small>0:00–0:05</small></h2>
    <div class="body">
      <p><b>1. No BODMAS: it works left to right.</b> So 999 − 252 ÷ 3 + 1 = gives (999 − 252) ÷ 3 + 1 with no brackets. Danger: <span class="bad">30 + 2 × 20 = gives 640</span>, so for a normal sum type the <b>multiplication first</b>: 2 × 20 + 30 = 70.</p>
      <p><b>2. Constant multiplier:</b> after [[3000 x 5 =]], typing only [[4 =]] gives 3000 × 4. One whole depreciation column in a few keys. (There is no x² key: type 20 × 20.)</p>
      <p>☐ T1 [[AC 2 + 3 x 4 =]] → {{20}} (not 14: left to right) &nbsp; ☐ T2 [[AC 3000 x 5 =]] → {{15000}}, then [[4 =]] → {{12000}}</p>
    </div>
  </div>
</section>

<!-- =============================== PAGE 2 =============================== -->
<section class="page">
  <div class="card c1">
    <h2>① Cost function <small>0:05–0:20 · ★ asked in all 3 papers (6 or 10 marks)</small></h2>
    <div class="body">
      <div class="vid"><span class="t">▶ Watch:</span> <a href="VVuPp1QZZKc8E&t=0s">VVuPp1QZZKc8E&amp;t=0s</a> <b>Start 0:00 → Stop 5:23</b> (stop when he says "part b").<br>
        English, slow. He solves C = 1500 + 5x + 0.01x²: C(200) = 2900 at 1:07, AC from 1:23, MC = 9 at 3:09, the 201st unit from 3:43. Same steps as your 30x + x².</div>
      <div class="fx"><b>Formulas:</b> AC = C(x) ÷ x · MC = dC/dx (the power comes down: x² → 2x, 30x → 30, a number → 0) · <b>actual cost of the (x+1)th unit = C(x+1) − C(x)</b>. <b>Check:</b> for C = a + bx + cx², that cost = MC(x) + c.</div>
      <div class="two w">
        <div>
          <p class="q"><span class="tag">P1 ★</span>The total cost C(x) = 1500 + 30x + x². Determine (i) AC (ii) MC (iii) MC when 20 units are produced (iv) the actual cost of producing the 21st unit.</p>
          <div class="sol">
            <p><b>Sol.</b> Given C(x) = 1500 + 30x + x².</p>
            <p>(i) AC = C(x)/x = (1500 + 30x + x²)/x = <b>1500/x + 30 + x</b></p>
            <p>(ii) MC = dC/dx = d/dx (1500 + 30x + x²) = 0 + 30 + 2x = <b>30 + 2x</b></p>
            <p>(iii) At x = 20: MC = 30 + 2(20) = 30 + 40 = <b>₹70</b></p>
            <p>(iv) Cost of the 21st unit = C(21) − C(20)</p>
            <p>C(21) = 1500 + 30(21) + (21)² = 1500 + 630 + 441 = 2571</p>
            <p>C(20) = 1500 + 30(20) + (20)² = 1500 + 600 + 400 = 2500</p>
          </div>
          <p class="ans">∴ Actual cost of the 21st unit = 2571 − 2500 = ₹71</p>
        </div>
        <div>
          <p class="q"><span class="tag">P2</span>C(x) = 800 + 20x + 2x². Find AC and MC at x = 10, and the actual cost of the 11th unit.</p>
          <div class="sol">
            <p><b>Sol.</b> AC = C(x)/x = 800/x + 20 + 2x</p>
            <p>At x = 10: AC = 800/10 + 20 + 2(10) = 80 + 20 + 20 = 120</p>
            <p>MC = dC/dx = 20 + 4x. At x = 10: MC = 20 + 40 = 60</p>
            <p>C(11) = 800 + 20(11) + 2(11)² = 800 + 220 + 242 = 1262</p>
            <p>C(10) = 800 + 20(10) + 2(10)² = 800 + 200 + 200 = 1200</p>
          </div>
          <p class="ans">∴ AC = ₹120, MC = ₹60, 11th unit = 1262 − 1200 = ₹62</p>
          <p class="note"><b>Check:</b> P1: 70 + 1 = 71 ✓ · P2: 60 + 2 = 62 ✓ · If asked, AC at 20 = 75 + 30 + 20 = ₹125.</p>
        </div>
      </div>
    </div>
  </div>

  <div class="card c2">
    <h2>② AP: sum + first term <small>0:20–0:35 · ★ all 3 papers</small></h2>
    <div class="body">
      <div class="vid"><span class="t">▶ Watch:</span> <a href="VVyhEgHT7-O9Q&t=3s">VVyhEgHT7-O9Q&amp;t=3s</a> <b>Start 0:03 → Stop 3:32</b>.<br>
        Hindi, <b>the exact paper question</b>: a = 252 at 0:51, n = 250 at 2:50, answer at 3:23. P2 needs no clip (one formula).</div>
      <div class="fx"><b>Formulas:</b> <b>tₙ = a + (n − 1)d</b> · last term l = a + (n − 1)d gives n · <b>Sₙ = n/2 (a + l)</b> · first number: divide and go UP; last number: divide and go DOWN.</div>
      <div class="two">
        <div>
          <p class="q"><span class="tag">P1 ★</span>Find the sum of all natural numbers between 250 and 1000 which are exactly divisible by 3.</p>
          <div class="sol">
            <p><b>Sol.</b> The numbers between 250 and 1000 divisible by 3 are 252, 255, 258, …, 999.</p>
            <p class="note">(Rough: 250 ÷ 3 = 83.3 → 3 × 84 = 252; 1000 ÷ 3 = 333.3 → 3 × 333 = 999.)</p>
            <p>This is an A.P. with a = 252, d = 3, l = 999. Let n be the number of terms.</p>
            <p>l = a + (n − 1)d ⇒ 999 = 252 + (n − 1)3</p>
            <p>⇒ (n − 1)3 = 747 ⇒ n − 1 = 249 ⇒ n = 250</p>
            <p>Sₙ = n/2 (a + l) = 250/2 (252 + 999) = 125 × 1251</p>
          </div>
          <p class="ans">∴ Required sum = 1,56,375</p>
        </div>
        <div>
          <p class="q"><span class="tag">P2 ★</span>The common difference of an A.P. is 3 and its 7th term is 11. Find the first term. <span class="note">(Jan 2024 and Jan 2026, Q1(b), 6 marks)</span></p>
          <div class="sol">
            <p><b>Sol.</b> Given d = 3 and t₇ = 11.</p>
            <p>We know tₙ = a + (n − 1)d, so t₇ = a + 6d.</p>
            <p>⇒ 11 = a + 6(3) ⇒ 11 = a + 18 ⇒ a = 11 − 18</p>
          </div>
          <p class="ans">∴ First term a = −7</p>
          <p class="note"><b>Check:</b> −7, −4, −1, 2, 5, 8, 11: the 7th term is 11 ✓</p>
          <div class="fast"><b>⚡ Calculator shortcut</b> (left to right, so no brackets): n: [[AC 999 - 252 / 3 + 1 =]] → {{250}} · S: [[AC 252 + 999 x 250 / 2 =]] → {{156375}}</div>
        </div>
      </div>
    </div>
  </div>
  <div class="card c6">
    <h2>③ Chain rule + implicit dy/dx (no calculator) <small>0:35–0:42 · ★ all 3 papers</small></h2>
    <div class="body">
      <div class="vid"><span class="t">▶ Watch:</span> <a href="VV7gKRqoOeyPA&t=0s">VV7gKRqoOeyPA&amp;t=0s</a> <b>Start 0:00 → Stop 1:46</b>. English: x³ + y³ = <b>3</b>xy (yours: xy), same steps; answer at 1:28.</div>
      <div class="two">
        <div>
          <p class="q"><span class="tag">P1 ★</span>If y = √u and u = 5 + 7x + x³, find dy/dx.</p>
          <div class="sol">
            <p><b>Sol.</b> y = √u = u^½ ⇒ dy/du = ½ u^(−½) = 1/(2√u)</p>
            <p>u = 5 + 7x + x³ ⇒ du/dx = 7 + 3x²</p>
            <p>By the chain rule, dy/dx = dy/du × du/dx = (7 + 3x²)/(2√u)</p>
          </div>
          <p class="ans">∴ dy/dx = (7 + 3x²) / (2√(5 + 7x + x³))</p>
        </div>
        <div>
          <p class="q"><span class="tag">P2 ★</span>If x³ + y³ = xy, find dy/dx.</p>
          <div class="sol">
            <p><b>Sol.</b> Differentiating both sides with respect to x:</p>
            <p>3x² + 3y²·dy/dx = x·dy/dx + y (product rule on xy)</p>
            <p>3y²·dy/dx − x·dy/dx = y − 3x²</p>
            <p>dy/dx (3y² − x) = y − 3x²</p>
          </div>
          <p class="ans">∴ dy/dx = (y − 3x²) / (3y² − x)</p>
        </div>
      </div>
    </div>
  </div>

</section>

<!-- =============================== PAGE 3 =============================== -->
<section class="page">
  <div class="card c3">
    <h2>④ Depreciation: SYD, two machines, matrix <small>0:42–1:00 · ★ Jan 2024 + Jan 2026 (6)</small></h2>
    <div class="body">
      <div class="vid"><span class="t">▶ Watch:</span> <a href="VV-tZyJaxhif4&t=395s">VV-tZyJaxhif4&amp;t=395s</a> <b>Start 6:35 → Stop 13:26</b>.<br>
        English. Two machines in a matrix, like your paper (his: ₹31,000 and ₹35,000 over 4 years). SYD idea at 6:39, 1 + 2 + 3 + 4 = 10 at 8:16, SYD working at 11:24, matrix answer 12:54–13:26. 8:51–11:07 is the straight-line method: keep watching, it shows how a two-machine matrix is written.</div>
      <div class="fx"><b>Formulas:</b> Amount = Cost − Scrap · sum of years' digits = n(n+1)/2 · depreciation in year k = (years left at the start of year k ÷ sum) × Amount · <b>matrix: D = [rates]ᵀ × [Amount₁ Amount₂]</b>, one column per machine.</div>
      <div class="two w">
        <div>
          <p class="q"><span class="tag">P1 ★</span>Two machines M₁ and M₂ cost ₹45,000 and ₹30,000. Each has a life of 5 years and nil scrap. Find each year's depreciation by the sum-of-years'-digits method, using matrix notation.</p>
          <div class="sol">
            <p><b>Sol.</b> Life n = 5 years, scrap = 0, so the amounts to depreciate are ₹45,000 and ₹30,000.</p>
            <p>Sum of years' digits = 1 + 2 + 3 + 4 + 5 = n(n + 1)/2 = (5 × 6)/2 = 15</p>
            <p>Rates for years 1 to 5: 5/15, 4/15, 3/15, 2/15, 1/15</p>
            <p><span class="mat">D = <span class="col">5/15<br>4/15<br>3/15<br>2/15<br>1/15</span> <span class="col">45000 &nbsp; 30000</span> = <span class="col"><span class="g2"><span>15000</span><span>10000</span><span>12000</span><span>8000</span><span>9000</span><span>6000</span><span>6000</span><span>4000</span><span>3000</span><span>2000</span></span></span></span></p>
            <p class="note">(5×1 matrix × 1×2 matrix = 5×2 matrix; rows = years 1 to 5, columns = M₁, M₂)</p>
          </div>
          <p class="ans">∴ M₁: ₹15,000, 12,000, 9,000, 6,000, 3,000 · M₂: ₹10,000, 8,000, 6,000, 4,000, 2,000 (totals 45,000 and 30,000 ✓)</p>
        </div>
        <div>
          <p class="q"><span class="tag">P2</span>A machine costs ₹1,10,000, its scrap value is ₹10,000 and its life is 4 years. Find each year's depreciation by SYD, in matrix form.</p>
          <div class="sol">
            <p><b>Sol.</b> Amount = 1,10,000 − 10,000 = ₹1,00,000</p>
            <p>Sum of years' digits = 4(5)/2 = 10</p>
            <p>D = [4/10 &nbsp;3/10 &nbsp;2/10 &nbsp;1/10]ᵀ × 1,00,000</p>
          </div>
          <p class="ans">∴ D = [40000 &nbsp;30000 &nbsp;20000 &nbsp;10000]ᵀ (total 1,00,000 ✓)</p>
          <div class="fast"><b>⚡ Calculator shortcut</b> (constant multiplier: a whole column):<br>M₁: [[AC 45000 / 15 =]] → {{3000}}, then [[AC 3000 x 5 =]] → {{15000}}, [[4 =]] → {{12000}}, [[3 =]] → {{9000}}, [[2 =]] → {{6000}}, [[1 =]] → {{3000}}<br>M₂: [[AC 30000 / 15 =]] → {{2000}}, then [[AC 2000 x 5 =]] → {{10000}}, [[4 =]] → {{8000}}, [[3 =]] → {{6000}}, [[2 =]] → {{4000}}, [[1 =]] → {{2000}}</div>
        </div>
      </div>
    </div>
  </div>

  <div class="card c4">
    <h2>⑤ Consumer's surplus + area by integration <small>1:00–1:22 · ★ all 3 papers</small></h2>
    <div class="body">
      <div class="vid"><span class="t">▶ Watch:</span> <a href="VVrORLQUuVOSg&t=36s">VVrORLQUuVOSg&amp;t=36s</a> <b>Start 0:36 → Stop 7:02 (end)</b>.<br>
        Hindi. The CS idea from 0:38, the working from 1:51. He uses p = 35 − 2x − x² at x = 3 (p₀ = 20) and also gets 27. The area (P3) uses the same integration rule.</div>
      <div class="fx"><b>Formula:</b> <b>CS = ∫ from 0 to x₀ of p dx − p₀·x₀</b> · integrate term by term: a number k → kx · x → x²/2 · x² → x³/3 · then (top limit) − (bottom limit) · p₀ = the price at x₀.</div>
      <div class="two">
        <div>
          <p class="q"><span class="tag">P1 ★</span>Demand law p = 20 − 2x − x². Find the consumer's surplus when the demand x₀ = 3.</p>
          <div class="sol">
            <p><b>Sol.</b> At x₀ = 3: p₀ = 20 − 2(3) − (3)² = 20 − 6 − 9 = 5</p>
            <p>CS = ∫₀³ (20 − 2x − x²) dx − p₀x₀</p>
            <p>= [20x − x² − x³/3]₀³ − 5 × 3</p>
            <p>= [20(3) − (3)² − (3)³/3] − 0 − 15</p>
            <p>= (60 − 9 − 9) − 15 = 42 − 15</p>
          </div>
          <p class="ans">∴ CS = 27</p>
          <p class="q"><span class="tag">P3 ★</span>Find the area bounded by y = x², the x-axis and the lines x = 2 and x = 3. <span class="note">(Q6(b), 6 marks)</span></p>
          <div class="sol">
            <p><b>Sol.</b> Required area = ∫₂³ y dx = ∫₂³ x² dx = [x³/3]₂³ = 27/3 − 8/3</p>
          </div>
          <p class="ans">∴ Area = 19/3 sq. units (≈ 6.33)</p>
        </div>
        <div>
          <p class="q"><span class="tag">P2 ★</span>Demand law p = 100 − 8x. Find the consumer's surplus when the market price p₀ = 4.</p>
          <div class="sol">
            <p><b>Sol.</b> At p₀ = 4: 4 = 100 − 8x ⇒ 8x = 96 ⇒ x₀ = 12</p>
            <p>CS = ∫₀¹² (100 − 8x) dx − p₀x₀</p>
            <p>= [100x − 4x²]₀¹² − 4 × 12</p>
            <p>= [100(12) − 4(12)²] − 0 − 48</p>
            <p>= 1200 − 576 − 48</p>
          </div>
          <p class="ans">∴ CS = 576</p>
          <div class="fast"><b>⚡ Calculator shortcut</b> for the area (left to right): [[AC 3 x 3 x 3 - 8 / 3 =]] → {{6.3333…}} = 19/3.<br><b>Check for CS</b> (in your head): for p = a − bx − cx², CS = b·x₀²/2 + 2c·x₀³/3 → P1: 9 + 18 = 27 ✓</div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- =============================== PAGE 4 =============================== -->
<section class="page">
  <div class="card c5">
    <h2>⑥ Word arrangements <small>1:27–1:40 · all 3 papers, a new word each time</small></h2>
    <div class="body">
      <div class="vid"><span class="t">▶ Watch 1:</span> <a href="VVCbkm4HLy41M&t=500s">VVCbkm4HLy41M&amp;t=500s</a> <b>Start 8:20 → Stop 13:10</b>: vowels together, with repeated letters (SISTER, ANIMATION, CORPORATION). English, slow.<br>
        <span class="t">▶ Watch 2:</span> <a href="VV7CCDN4q3Ud4&t=534s">VV7CCDN4q3Ud4&amp;t=534s</a> <b>Start 8:54 → Stop 10:42</b>: no two vowels together = the gap method (BANKER → 480). English.</div>
      <div class="fx"><b>Formulas:</b> all = n!/(repeats)! · <b>together</b>: vowels = 1 letter, × vowels inside · <b>no two together</b>: consonants first, vowels in the gaps. <b>Write the letter-count line first.</b></div>
      <div class="two">
        <div>
          <p class="q"><span class="tag">P1 ★</span>How many arrangements of the letters of ACCOUNTANT? In how many are the vowels together?</p>
          <div class="sol">
            <p><b>Sol.</b> ACCOUNTANT has 10 letters: A twice, C twice, N twice, T twice, O, U.</p>
            <p>(i) Total = 10!/(2! 2! 2! 2!) = 36,28,800/16 = 2,26,800</p>
            <p>(ii) Take the vowels A, O, U, A as one letter. Arrange 7: (AOUA), C, C, N, N, T, T in 7!/(2! 2! 2!) = 5040/8 = 630 ways. The vowels among themselves: 4!/2! = 12 ways.</p>
          </div>
          <p class="ans">∴ 2,26,800 · vowels together = 630 × 12 = 7,560</p>
        </div>
        <div>
          <p class="q"><span class="tag">P2 ★</span>How many arrangements of EXAMINATION? In how many are no two vowels together?</p>
          <div class="sol">
            <p><b>Sol.</b> EXAMINATION has 11 letters: A twice, I twice, N twice, E, X, M, T, O.</p>
            <p>(i) Total = 11!/(2! 2! 2!) = 3,99,16,800/8 = 49,89,600</p>
            <p>(ii) Consonants X, M, N, T, N: 5!/2! = 60 ways. They leave 6 gaps _X_M_N_T_N_. The 6 vowels E, A, A, I, I, O fill them in ⁶C₆ × 6!/(2! 2!) = 1 × 180 = 180 ways.</p>
          </div>
          <p class="ans">∴ 49,89,600 · no two vowels together = 60 × 180 = 10,800</p>
        </div>
      </div>
      <div class="fast"><b>⚡ Calculator shortcut</b> (one chain, then ÷ 2 for every repeated pair): [[AC 10 x 9 x 8 x 7 x 6 x 5 x 4 x 3 x 2 / 16 =]] → {{226800}} · [[AC 11 x 10 x 9 x 8 x 7 x 6 x 5 x 4 x 3 x 2 / 8 =]] → {{4989600}} (MATHEMATICS gives the same)</div>
    </div>
  </div>

  <div class="card c0">
    <h2>Bonus, only if Q1 is compulsory: cricket team <small>Dec 2024 Q1(g), 5 marks · 1 minute to learn</small></h2>
    <div class="body">
      <p class="q">In how many ways can a team of 11 be chosen from 12 players, one of whom is the captain, if (i) there is no condition (ii) the captain must be in the team (iii) the captain must not be in the team? <span class="note">(wording shortened)</span></p>
      <div class="sol">
        <p><b>Sol.</b> We use ⁿCᵣ = n!/(r!(n − r)!).</p>
        <p>(i) ¹²C₁₁ = 12!/(11! 1!) = 12 &nbsp;·&nbsp; (ii) the captain is in, so choose 10 more from the other 11: ¹¹C₁₀ = 11 &nbsp;·&nbsp; (iii) choose all 11 from the other 11: ¹¹C₁₁ = 1</p>
      </div>
      <p class="ans">∴ 12 ways · 11 ways · 1 way</p>
    </div>
  </div>

  <div class="box cr">
    <h2>LAST 10 MINUTES <small>1:50–2:00 · read aloud twice</small></h2>
    <div class="body">
      <table class="ft">
        <tr><td>Cost</td><td>AC = C ÷ x · MC = dC/dx · next unit = C(x+1) − C(x) · check: MC(x) + c</td></tr>
        <tr><td>AP</td><td>tₙ = a + (n−1)d · put l = a + (n−1)d to get n · S = n/2 (a + l) · round a UP, l DOWN</td></tr>
        <tr><td>SYD</td><td>sum = n(n+1)/2 · D = [5/15 4/15 3/15 2/15 1/15]ᵀ × [45000 30000]</td></tr>
        <tr><td>CS / area</td><td>CS = ∫ from 0 to x₀ of p dx − p₀x₀ · k → kx, x → x²/2, x² → x³/3 · top − bottom</td></tr>
        <tr><td>Chain</td><td>dy/dx = dy/du × du/dx · implicit: y³ → 3y²·dy/dx, xy → x·dy/dx + y</td></tr>
        <tr><td>Words</td><td>n!/(repeats)! · together = block · not together = gaps · team of 11 from 12: 12, with captain 11, without 1</td></tr>
      </table>
      <p><b>Answer format (this is where the marks are):</b> Sol. → given → formula → put in the numbers → ∴ answer with ₹ → box it. Write the formula even if you get stuck: it earns method marks. Never leave a ★ type blank.</p>
      <ul>
        <li><b>First 5 minutes:</b> read the whole paper and tick every question that looks like ① to ⑥.</li>
        <li><b>If it says "attempt any five" (8 questions of 6 + 6):</b> Q8 (SYD + AP sum) → Q6 (CS + area) → Q4 (cost: part a) → Q1 (AP first term: part b) → Q3 (chain + implicit) → Q2 (arrangements: part b).</li>
        <li><b>If Q1 is compulsory (any 4 short parts):</b> in Q1 do AP sum, CS, MATHEMATICS and the cricket team. Then the cost question (10 marks) and the chain-rule part, and write the formula in every other part.</li>
        <li>Calculator: press AC before every sum; it works left to right, so <b>multiply first, then add</b>. Repeating answers: 70, 71 · 1,56,375 · −7 · 15000…3000 and 10000…2000 · 27, 576, 19/3 · 2,26,800, 7,560, 49,89,600, 10,800.</li>
      </ul>
    </div>
  </div>
</section>
"""


def build():
    body = BODY.replace('href="VV', 'href="' + V).replace('>VV', '>' + V)
    body = re.sub(r"\[\[(.+?)\]\]", keys, body)
    body = re.sub(r"\{\{(.+?)\}\}", scr, body)
    html = ("<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n"
            "<title>BBA103 Morning 2-Hour Plan</title>\n<style>" + CSS + "</style>\n</head>\n<body>\n"
            + body + "</body>\n</html>\n")
    OUT.write_text(html, encoding="utf-8")
    print("wrote", OUT.name, len(html), "bytes")


if __name__ == "__main__":
    build()
