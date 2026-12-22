// Builds "BBA211 SAPM Answer Sheet.html/.pdf". Needs katex in ./node_modules and playwright.
const katex = require('katex'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const OUT = '/home/user/Video-Editing/BBA211_SAPM_Plan/BBA211 SAPM Answer Sheet';
const fdir = path.join(__dirname, 'node_modules/katex/dist/fonts');
let css = fs.readFileSync(path.join(__dirname, 'node_modules/katex/dist/katex.min.css'), 'utf8');
css = css.replace(/src:url\(fonts\/([^)]+?)\.woff2\)[^;}]*/g, (m, f) =>
  'src:url(data:font/woff2;base64,' + fs.readFileSync(path.join(fdir, f + '.woff2')).toString('base64') + ') format("woff2")');
const M = s => s.replace(/\$\$([\s\S]+?)\$\$/g, (m, t) => katex.renderToString(t, { displayMode: true, throwOnError: true }))
               .replace(/\$([^$]+?)\$/g, (m, t) => katex.renderToString(t, { throwOnError: true }));
const Q = (no, src, q, ans) => { const n = no.match(/^\d+/)[0]; return `<div class="q"><div class="qh"><b>${no}</b> <span class="m">${src}</span> <span class="cnt">Asked ${(asked[n] || [0, 0])[0] + (asked[n] || [0, 0])[1]}× · expect ${EXP[n].replace(/<\/?b>/g, '')}</span><br>${q}</div><div class="a"><b class="ans">Ans.</b> ${ans}</div></div>`; };
const T = (head, rows) => `<table class="t"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<td><b>${c}</b></td>`).join('')}</tr>`).join('')}</table>`;
const Y = (id, len) => `<a href="https://www.youtube.com/watch?v=${id}&t=0s">▶ youtu.be/<wbr>${id}</a><br><span class="tm">0:00 → ${len}</span>`;
const E = '<b class="ez">Easy</b>', EM = '<b class="em">Easy–<wbr>Med</b>', MD = '<b class="em">Medium</b>';
const VH = c => `<b class="vh">Very high</b> ${c}`, HI = c => `<b class="hi">High</b> ${c}`, MDc = c => `<b class="md">Medium</b> ${c}`;

// ---------------- INDEX (pages 1–2) ----------------
const rows = [
 ['1','Risk: types, measurement, systematic vs unsystematic, diversification','systematic and unsystematic risk hindi',Y('3L-SeN5m5fs','6:38'),'<b>1</b> long Q (12)',E],
 ['2','Fundamental analysis: EIC framework; fundamental vs technical','EIC approach fundamental analysis hindi',Y('mR8K5bxt_Y4','16:25'),'<b>1</b> long Q (12)',E],
 ['3','Dow theory: tenets, 3 trends, use for traders','dow theory technical analysis hindi',Y('D3_59Vnv1nc','9:30'),'<b>1</b> Q (5–12)',E],
 ['4','Efficient market hypothesis: 3 forms, inefficiencies','efficient market hypothesis hindi',Y('sq5L53BLlnM','16:39'),'<b>0–1</b> (only if an old paper is reused)',E],
 ['5','CAPM: formula, assumptions, limits + numericals','CAPM numerical hindi',Y('pP5hK_3ikuc','18:56'),'<b>1–2</b> Qs (theory + numerical)',E],
 ['6','Share valuation: dividend discount (Gordon), P/E','gordon growth model dividend discount numerical',Y('TlH3_iOHX3s','7:24')+' (Eng)','<b>1</b> numerical (4–6)',EM],
 ['7','CML vs SML; over/undervalued shares','CML vs SML difference',Y('kvZ1yyRujZs','6:50'),'<b>1</b> part (5–6)',MD],
 ['8','Investment vs speculation vs gambling','investment speculation gambling difference hindi',Y('ApT4bjll7yw','10:34'),'<b>0–1</b> (only if an old paper is reused)',E],
 ['9','Mutual funds: NAV, types, ETF vs MF, money market MF','mutual fund NAV hindi; ETF vs mutual fund',Y('K8YYbdF-F-I','6:25'),'<b>1–2</b> parts (5–12)',E],
 ['10','Bonds: value, YTM, coupon vs zero-coupon, bond risks, yield curve','bond valuation YTM hindi',Y('EcHRXAv41S8','17:21'),'<b>1–2</b> parts (4–6 each)',MD],
 ['11','Portfolio return &amp; risk: 2 stocks, SD, covariance, correlation','portfolio return and risk two assets',Y('Lp1p-Xeek1k','12:55')+' (Eng)','<b>0–1</b> long numerical (12)',MD],
 ['12','Markowitz model, efficient frontier, minimum-risk portfolio','markowitz efficient frontier hindi',Y('ysNAwWix4ZA','7:43'),'<b>1</b> part (4–6)',MD],
 ['13','Sharpe, Treynor, Jensen (fund performance)','sharpe treynor jensen numerical',Y('7pcCVYGvT0U','13:49'),'<b>1</b> numerical (6)',E],
 ['14','Technical tools: support / resistance, head &amp; shoulders, moving averages','support resistance head and shoulders hindi','<i>(no video picked: search this)</i>','<b>0–1</b> short part (5)',MD],
 ['15','APT vs CAPM','arbitrage pricing theory vs CAPM','<i>(no video picked: search this)</i>','<b>0–1</b> part (5–6)',MD],
 ['16','Investment options in India; asset allocation; passive vs active','investment avenues in India','<i>(no video picked: search this)</i>','<b>0–1</b> long Q (6–12)',E],
 ['17','Short notes bank (for a compulsory Q1)','—','','<b>2–4</b> notes (2–5 each)',E],
];
const skip = [
 ['Sharpe optimal portfolio (cut-off rate, residual variance)','2023 Q8(b)','Long table, hard'],
 ['Two-stage dividend growth model','syllabus','Long; learn only the formula in Ans. 6'],
 ['Three-asset Markowitz portfolio risk','syllabus','Long; the 2-asset version (Ans. 11) is enough'],
 ['Green investing','2024 Q9','No longer in the BBA 211 syllabus'],
];
const pyq = [
 ['BBA-310 Jun 2024','Q1(a) investment vs speculation vs gambling → 8 · Q1(b) YTM → 10 · Q1(c) Dow theory → 3 · Q1(d) CML vs SML → 7 · Q1(e) ETF vs MF → 9 · Q1(f) NAV → 9 · Q2 risk → 1 · Q3 investment options → 16 · Q4(a) Megatron (CAPM + Gordon) → 5, 6 · Q4(b) efficient frontier → 12 · Q4(c) coupon vs non-coupon bonds → 10 · Q5 CAPM → 5 · Q6 fundamental vs technical → 2 · Q7 EMH → 4 · Q8 money market MF → 9 · Q9 green investing → skip'],
 ['MS-225 Feb 2023','Q1 two stocks, boom/recession → 11 · Q2 short notes: yield curve → 10, leveraged portfolio → 17, minimum-risk portfolio → 12, coefficient of determination → 17, head &amp; shoulders → 14, EMH → 4, security analysis → 17, call money market → 17, ratio analysis → 2 · Q3 Dow theory → 3 · Q4 fundamental analysis → 2 · Q5(a) CAPM → 5 · Q5(b) diversification → 1 · Q6 Gordon + CAPM → 6, 5 · over/undervalued (SML) → 7 · risk → 1 · cost of equity → 6 · optimal portfolio → skip'],
];
const asked = {}; // answer no. -> [2024 count, 2023 count], counted from the map above
pyq.forEach((r, k) => { for (const m of r[1].matchAll(/→ (\d+(?:, \d+)*)/g)) m[1].split(', ').forEach(n => { (asked[n] = asked[n] || [0, 0])[k]++; }); });
const AK = n => { const [a, b] = asked[n] || [0, 0]; return a + b ? `<b>${a + b}×</b> (2024: ${a}, 2023: ${b})` : '<b>0×</b> (only in syllabus)'; };
const NOTSYL = ['4', '8']; // asked in older papers but not in the BBA 211 syllabus
const CH = n => { if (NOTSYL.includes(n)) return '<b class="lo">Low</b> (not in BBA 211 syllabus)'; const [a, b] = asked[n] || [0, 0]; return a && b ? '<b class="vh">Very high</b>' : a || b ? '<b class="hi">High</b>' : '<b class="md">Medium</b>'; };
const EXP = {}; rows.forEach(r => EXP[r[0]] = r[4]);
console.log('asked', JSON.stringify(asked));
const index = `<h1>BBA211 Security Analysis &amp; Portfolio Management: index</h1>
<p class="sub"><b>BBA 211 is new</b> (2024-25 scheme); its only paper (Jan 2026) isn’t online. Counts come from 2 older papers on the same topics (BBA-310 Jun 2024, MS-225 Feb 2023), checked against the new syllabus: a prediction, not a guarantee. <b>Ans.</b> = answer no. (answers from page 4). <b>Page 3 = the 80/20 list.</b> Numbers checked in Python (59 checks).</p>
<div class="box"><b>Expected paper:</b> 60 marks, 3 hours. Other 60-mark papers of this scheme say “attempt any 5 of 8 questions”, 12 marks each (often 6 + 6); some make Q1 (short notes) compulsory. This paper is <b>mostly theory</b>: learn the points and the tables, then write them out with headings.</div>
<table class="ix"><colgroup><col style="width:5.5%"><col style="width:21.5%"><col style="width:34%"><col style="width:16%"><col style="width:13%"><col style="width:10%"></colgroup><tr><th>Ans.</th><th>Topic keyword</th><th>YouTube: search keyword + video (Hindi unless marked)</th><th>Asked before + chance</th><th>Expected in your paper</th><th>Diffi&shy;culty</th></tr>
${rows.map(r => `<tr><td class="c">${r[0]}</td><td><b>${r[1]}</b></td><td><span class="kw">${r[2]}</span><br>${r[3]}</td><td>${AK(r[0])}<br>${CH(r[0])}</td><td>${r[4]}</td><td>${r[5]}</td></tr>`).join('')}
</table>
<p class="sub" style="margin-top:3px"><b>Asked before</b> = questions or parts on this topic in the 2 past papers (counted from the map below). <b>Expected</b> = my estimate for your paper. <b>Chance:</b> Very high = both papers · High = one paper · Medium = syllabus only · Low = not in the BBA 211 syllabus. Videos come from search results and were not watched; if one doesn't suit you, search the keyword.</p>
<div class="two">
<div class="plan p20"><b>🎯 Plan for 20 marks (about 2½ hours)</b><br>Learn <b>Tier 1</b> on page 3: <b>Ans. 1, 2, 5, 13</b>. In the hall pick the two questions you know best and write them in full: 2 × 12 = 24. Then add any short part you know.</div>
<div class="plan p40"><b>🚀 Plan for 40 marks (about 4–5 hours)</b><br><b>Tiers 1–3</b> on page 3: Ans. 1, 2, 5, 13, then 6, 3, 9, then 12, 16, 10, 15, 7. That covers all 4 units. Numericals get full marks when the formula line is written.</div>
</div>
<h2>Past questions → answer number</h2>
<table class="ix"><tr><th style="width:15%">Paper</th><th>Question → Ans.</th></tr>${pyq.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')}</table>
<p class="sub" style="margin-top:4px"><b>⛔ Skip:</b> Sharpe optimal portfolio (2023 Q8b) · green investing, EMH, investment vs speculation (not in the BBA 211 syllabus). Two-stage DDM and three-asset Markowitz: formula only.</p>
<div style="break-after:page"></div>`;


// ---------------- 80/20 PAGE (page 3) ----------------
const t80 = [
 ['1','Risk and return','1','I','40 min','3×','1 long Q (12)','Actual return ≠ expected. <b>Systematic</b> (market, interest-rate, inflation, exchange-rate; can’t diversify) vs <b>unsystematic</b> (business, financial, credit, liquidity; diversifiable). Measure: σ, CV = σ/mean, β; alpha = actual − CAPM return. Diversification curve.'],
 ['1','Fundamental analysis','2','I','40 min','3×','1 long Q (12)','Intrinsic value vs price. <b>E-I-C</b>: Economy (GDP, inflation, interest, budget; leading / coincident / lagging indicators) → Industry (life cycle, SWOT) → Company (EPS, P/E, ROE, debt, management). Value &gt; price → buy. Table vs technical analysis.'],
 ['1','CAPM','5','IV','40 min','4×','1–2 Qs','$E(R)=R_f+\\beta(R_m-R_f)$. Assumptions; expected vs required return: expected &gt; required → undervalued, buy. Limits: β unstable, one factor. Example: Rf 6%, Rm 12%, β 1.5 → 6 + 1.5 × 6 = <b>15%</b>.'],
 ['1','Sharpe, Treynor, Jensen','13','IV','20 min','0× (named in syllabus)','1 numerical (6)','Sharpe = (Rp − Rf) ÷ σp · Treynor = (Rp − Rf) ÷ βp · Jensen α = Rp − [Rf + βp(Rm − Rf)]. Higher is better. Rf 6, Rm 12, fund 13%, σ 10, β 0.8 → <b>0.70, 8.75, +2.2</b>.'],
 ['2','Share valuation (DDM)','6','II','20 min','3×','1 numerical (4–6)','P0 = D1 ÷ (k − g), D1 = D0(1 + g); no growth P0 = D ÷ k; P/E: price = EPS × P/E. D0 ₹2.60, g 8%, k 16% → <b>₹35.10</b>. Often joined with CAPM (find k first).'],
 ['2','Technical analysis, Dow theory','3','II','25 min','2×','1 Q (5–12)','Assumptions: market discounts everything, prices move in trends, history repeats. Dow: 3 trends (primary, secondary, minor), 3 phases, averages and volume confirm. Draw HH–HL.'],
 ['2','Mutual funds','9','IV','20 min','3×','1–2 parts','Pool of money run by an AMC, SEBI-regulated. By structure: open-ended, close-ended, interval. By objective: equity, debt, hybrid, money market, index, ELSS. Pros: diversification, expert, liquid, SIP. Cons: fees, no control. NAV = (assets − liabilities) ÷ units.'],
 ['3','Markowitz, efficient frontier','12','III','25 min','2×','1 part (4–6)','Risk depends on correlation: low ρ cuts risk. σp² = wA²σA² + wB²σB² + 2wAwBρσAσB. Frontier = upper-left edge; optimum = where the highest indifference curve touches it. Draw it.'],
 ['3','Asset allocation, PMS','16','III','20 min','1×','0–1 Q (6–12)','Pyramid: base safe (FDs, bonds) → middle (blue chips, MFs) → top risky. Life cycle: young = more equity → retired = debt. Passive (index funds, SIP) vs active (market timing, style investing).'],
 ['3','Bonds, APT, CML vs SML','10, 15, 7','I, IV','30 min','2–3×','1–2 parts','YTM ≈ [C + (F − P) ÷ n] ÷ [(F + P) ÷ 2] (YTC/YTP: use call or put price and years). APT: many macro factors vs CAPM’s one β. CML: σ axis, efficient portfolios; SML: β axis, all shares.'],
];
const p8020 = `<h1>80/20 page: learn these first, in this order</h1>
<div class="box"><b>Basis:</b> BBA 211 is new (2024-25 scheme); its only paper (Jan 2026) isn’t online. So the ranking follows the <b>BBA 211 syllabus</b> (4 units × 15 h ≈ 2 questions per unit), checked against 2 older papers on the same topics. Not a guarantee. <b>The “memorise” column is the true 20%.</b></div>
<table class="ix e8"><colgroup><col style="width:8.5%"><col style="width:23.5%"><col style="width:68%"></colgroup>
<tr><th>Tier</th><th>Topic · unit · time · expect</th><th>Memorise these lines</th></tr>
${t80.map(r => `<tr class="tier${r[0]}"><td class="c">${r[0]}<br>Ans.<br>${r[2]}</td><td><b>${r[1]}</b><br>Unit ${r[3]} · ${r[4]} · expect ${r[6]}</td><td>${r[7]}</td></tr>`).join('')}</table>
<p class="sub" style="margin-top:4px"><b>Units covered</b> (≈ 2 questions per unit, you write 5 of about 8): <b>Tier 1</b> = Units I + IV → about <b>4 of 8</b> questions (28% of the answer pages) · <b>+ Tier 2</b> adds Unit II → about <b>6 of 8</b> (46%) · <b>+ Tier 3</b> adds Unit III → <b>all 8</b> (74%).</p>
<p class="sub" style="margin-top:4px"><b>🎯 20 marks:</b> Tier 1 (about 2½ h); write 2 questions in full. <b>🚀 40 marks:</b> Tiers 1–3 (about 5 h). <b>Skip:</b> Ans. 4 (EMH) and 8 (investment vs speculation), not in the BBA 211 syllabus; leave 11, 14, 17 for last.</p>
<div style="break-after:page"></div>`;

// ---------------- SVG diagrams ----------------
const svgDiv = `<svg viewBox="0 0 260 120" class="fig"><line x1="30" y1="10" x2="30" y2="100" stroke="#000"/><line x1="30" y1="100" x2="250" y2="100" stroke="#000"/>
<path d="M40 20 Q70 70 120 74 T245 78" fill="none" stroke="#1f5fbf" stroke-width="2.2"/><line x1="30" y1="80" x2="250" y2="80" stroke="#b3261e" stroke-dasharray="4 3"/>
<text x="120" y="60" font-size="10">Unsystematic risk (falls)</text><text x="120" y="93" font-size="10" fill="#b3261e">Systematic risk (stays)</text>
<text x="2" y="55" font-size="10" transform="rotate(-90 10 55)">Risk σ</text><text x="120" y="114" font-size="10">Number of securities →</text></svg>`;
const svgDow = `<svg viewBox="0 0 260 110" class="fig"><line x1="20" y1="10" x2="20" y2="95" stroke="#000"/><line x1="20" y1="95" x2="255" y2="95" stroke="#000"/>
<polyline points="25,85 60,55 80,68 120,35 140,50 185,18 205,32 245,8" fill="none" stroke="#1b7a2c" stroke-width="2.2"/>
<text x="55" y="50" font-size="9">HH</text><text x="74" y="80" font-size="9">HL</text><text x="115" y="30" font-size="9">HH</text><text x="134" y="62" font-size="9">HL</text>
<text x="140" y="90" font-size="10">Bull: HH + HL</text><text x="22" y="107" font-size="10">Primary trend = tide; dips = secondary</text></svg>`;
const svgSML = `<svg viewBox="0 0 260 120" class="fig"><line x1="30" y1="10" x2="30" y2="100" stroke="#000"/><line x1="30" y1="100" x2="250" y2="100" stroke="#000"/>
<line x1="30" y1="80" x2="240" y2="20" stroke="#1f5fbf" stroke-width="2.2"/><text x="200" y="22" font-size="10" fill="#1f5fbf">SML</text>
<circle cx="120" cy="35" r="4" fill="#1b7a2c"/><text x="70" y="30" font-size="9" fill="#1b7a2c">above = undervalued (buy)</text>
<circle cx="170" cy="75" r="4" fill="#b3261e"/><text x="140" y="90" font-size="9" fill="#b3261e">below = overvalued (sell)</text>
<text x="4" y="84" font-size="10">Rf</text><text x="2" y="50" font-size="10" transform="rotate(-90 10 50)">E(R)</text><text x="190" y="114" font-size="10">Beta β →</text><line x1="135" y1="100" x2="135" y2="50" stroke="#999" stroke-dasharray="3 3"/><text x="125" y="112" font-size="9">β=1</text></svg>`;
const svgEF = `<svg viewBox="0 -4 260 129" class="fig"><line x1="30" y1="10" x2="30" y2="105" stroke="#000"/><line x1="30" y1="105" x2="250" y2="105" stroke="#000"/>
<path d="M200 95 Q70 85 80 55" fill="none" stroke="#999" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M80 55 Q95 25 215 12" fill="none" stroke="#1f5fbf" stroke-width="2.6"/>
<circle cx="80" cy="55" r="3.5" fill="#b3261e"/><text x="38" y="60" font-size="9" fill="#b3261e">MVP</text><text x="150" y="9" font-size="10" fill="#1f5fbf">Efficient frontier</text>
<path d="M95 15 Q115 45 200 50" fill="none" stroke="#1b7a2c" stroke-width="1.5"/><circle cx="124" cy="33" r="3.5" fill="#1b7a2c"/><text x="150" y="64" font-size="9" fill="#1b7a2c">optimum point</text>
<text x="120" y="85" font-size="9">inefficient (below)</text><text x="2" y="60" font-size="10" transform="rotate(-90 10 60)">Return</text><text x="120" y="119" font-size="10">Risk σ →</text></svg>`;

// ---------------- ANSWERS ----------------
const A = [];
A.push(Q('1. Risk', '[BBA-310 Jun 24 Q2 (12.5) · MS-225 Feb 23 Q5(b), Q7]', 'What are the different types of risk in investment? How can risk be measured? Distinguish between systematic and unsystematic risk with examples.',
`<p><b>Meaning:</b> Risk is the chance that the actual return on an investment will differ from the expected return. <b>Total risk = Systematic risk + Unsystematic risk.</b></p>
<div class="two"><div><b>A. Systematic risk</b> (market, non-diversifiable)<ol>
<li><b>Market risk:</b> whole market falls (recession, war, elections, FII selling).</li>
<li><b>Interest-rate risk:</b> RBI raises the repo rate → bond and share prices fall.</li>
<li><b>Purchasing-power (inflation) risk:</b> inflation cuts the real value of returns.</li>
<li><b>Exchange-rate and political risk:</b> rupee falls; tax or policy changes.</li></ol></div>
<div><b>B. Unsystematic risk</b> (specific, diversifiable)<ol>
<li><b>Business risk:</b> fall in sales, competition, strike, product failure.</li>
<li><b>Financial risk:</b> heavy debt → fixed interest burden (leverage).</li>
<li><b>Credit/default risk:</b> issuer fails to pay interest or principal.</li>
<li><b>Management and liquidity risk:</b> fraud, poor decisions, shares hard to sell.</li></ol></div></div>
<p><b>Measurement of risk:</b> (i) Range = highest − lowest return. (ii) Variance $\\sigma^2=\\sum p\\,(R-\\bar R)^2$, standard deviation $\\sigma=\\sqrt{\\sigma^2}$ (higher σ = more total risk). (iii) Coefficient of variation $CV=\\sigma/\\bar R$ (risk per unit of return). (iv) Beta $\\beta=\\dfrac{Cov(R_i,R_m)}{\\sigma_m^2}$ measures systematic risk (β &gt; 1 aggressive, β &lt; 1 defensive). (v) Alpha α = actual return − CAPM return.</p>
${T(['Basis', 'Systematic risk', 'Unsystematic risk'], [
 ['Meaning', 'Arises from factors affecting the whole market', 'Arises from factors unique to one company or industry'],
 ['Causes', 'Economy, inflation, interest rates, politics, war', 'Strikes, management, competition, high debt'],
 ['Control', 'Cannot be controlled by the company', 'Can be controlled to some extent'],
 ['Diversification', 'Cannot be removed', 'Can be removed (15–20 shares of different industries)'],
 ['Measured by', 'Beta (β)', 'Residual (unique) variance'],
 ['Reward', 'Investors get a risk premium for it', 'No extra reward'],
 ['Example', 'RBI hikes the repo rate; COVID-19 crash of March 2020', 'Labour strike in one company; fraud by a CEO']])}
<div class="two"><div>${svgDiv}</div><div><p><b>Diversification:</b> spreading money over many securities with low or negative correlation. As the number of securities rises, unsystematic risk falls, but systematic risk remains (see the diagram).</p>
<p><b>Conclusion:</b> unsystematic risk can be diversified away, so only systematic risk (β) is rewarded with extra return.</p></div></div>`));

A.push(Q('2. Fundamental analysis', '[BBA-310 Q6 (12.5) · MS-225 Q4, Q2(g)]', 'What is fundamental analysis? Explain the EIC framework. State its importance and how it differs from technical analysis.',
`<p><b>Meaning:</b> Fundamental analysis studies the <b>E</b>conomy, the <b>I</b>ndustry and the <b>C</b>ompany to find the <b>intrinsic (true) value</b> of a share. If intrinsic value &gt; market price, the share is undervalued, so buy. If it is lower, the share is overvalued, so sell.</p>
<p><b>1. Economic analysis:</b> GDP growth, inflation, interest rates, fiscal policy (budget, taxes), monetary policy (RBI repo rate), monsoon, exchange rate, FII flows.<br>
<i>Indicators:</i> <b>Leading</b> (move before the economy: Sensex/Nifty, money supply, new orders, PMI). <b>Coincident</b> (move with it: GDP, IIP, retail sales). <b>Lagging</b> (move after it: unemployment, CPI inflation, lending rates).</p>
${T(['Macro variable rises', 'Effect on share prices'], [['GDP growth, good monsoon, FII inflows', '↑ Prices rise'], ['Inflation, interest rates, fiscal deficit', '↓ Prices fall'], ['Rupee depreciates', 'Exporters (IT, pharma) ↑; importers (oil) ↓']])}
<p><b>2. Industry analysis:</b> industry life cycle: (i) pioneering, (ii) expansion/growth (best stage to invest), (iii) maturity/stagnation, (iv) decline. Also SWOT analysis, competition, demand, government policy and entry barriers.</p>
<p><b>3. Company analysis:</b> <i>Financial</i>: EPS, P/E, ROE, profit margin, debt–equity, dividend payout, growth in sales and profit. <i>Non-financial</i>: quality of management, brand, market share, technology, corporate governance.</p>
<p><b>Importance:</b> ① finds undervalued shares ② builds long-term wealth ③ avoids weak companies ④ helps choose shares for a portfolio ⑤ shows how the economy and policy affect shares ⑥ used by mutual funds, banks and analysts.</p>
${T(['Basis', 'Fundamental analysis', 'Technical analysis'], [
 ['Meaning', 'Finds intrinsic value from economy, industry and company', 'Predicts price movement from past price and volume'],
 ['Question answered', 'What to buy', 'When to buy or sell'],
 ['Data used', 'Financial statements, economic data', 'Price and volume charts'],
 ['Time horizon', 'Long term', 'Short term'],
 ['Used by', 'Investors', 'Traders'],
 ['Assumption', 'Price can differ from true value but returns to it', 'Price discounts everything; prices move in trends; history repeats'],
 ['Tools', 'EIC, ratios, DCF, P/E', 'Dow theory, trend lines, moving averages, chart patterns']])}
<p><b>Conclusion:</b> fundamental analysis tells <b>what</b> to buy; technical analysis tells <b>when</b>. Using both together is best.</p>`));

A.push(Q('3. Dow theory', '[BBA-310 Q1(c) · MS-225 Q3]', 'State the assumptions (basic tenets) of Dow theory. How does it form the basis of technical analysis, and how is it useful for traders?',
`<p><b>Meaning:</b> Given by <b>Charles H. Dow</b> (founder of the Wall Street Journal), later developed by William Hamilton and Robert Rhea. It is the oldest theory of technical analysis: the market moves in trends that can be identified from price averages.</p>
<div class="two"><div><b>Basic tenets:</b><ol>
<li><b>The averages discount everything</b>: all news is already in the price.</li>
<li><b>Three movements:</b> (i) <i>Primary trend</i>: bull or bear, 1 year or more ("tide"); (ii) <i>Secondary reaction</i>: correction of 3 weeks to 3 months, retracing ⅓ to ⅔ of the move ("waves"); (iii) <i>Minor moves</i>: under 3 weeks, not important ("ripples").</li>
<li><b>Three phases of a primary trend:</b> Bull: accumulation → public participation → distribution. Bear: distribution → public panic → despair.</li>
<li><b>The averages must confirm each other</b> (Industrial and Transport averages; in India, e.g. Sensex and Nifty).</li>
<li><b>Volume must confirm the trend</b>: volume rises in the direction of the main trend.</li>
<li><b>A trend continues until a clear reversal signal:</b> bull = higher highs and higher lows; bear = lower highs and lower lows.</li></ol></div><div>${svgDow}</div></div>
<p><b>Basis of technical analysis:</b> trends, support/resistance, confirmation by volume and reversal signals all come from Dow theory. Trend lines and chart patterns are built on it.</p>
<p><b>Use for traders:</b> ① identifies the main trend, so you trade with it ② signals a change from bull to bear ③ ignores daily noise ④ confirmation (averages and volume) reduces false signals.</p>
<p><b>Limitations:</b> signals come late, after a big part of the move; it is hard to tell a secondary reaction from a new primary trend; it gives no price target or time; it uses closing prices only.</p>`));

A.push(Q('4. Efficient market hypothesis (EMH)', '[BBA-310 Q7 (12.5) · MS-225 Q2(f)]', 'What is EMH? Explain its forms. State the reasons for inefficiency in the market with examples.',
`<p><b>Meaning:</b> Given by <b>Eugene Fama (1970)</b>. A market is efficient when share prices <b>fully and quickly reflect all available information</b>. New information arrives at random, so prices follow a “random walk” and no investor can <b>consistently</b> earn abnormal returns.</p>
${T(['Form', 'Prices reflect', 'So this cannot beat the market', 'Tests'], [
 ['1. Weak form', 'All past prices and volumes', 'Technical analysis', 'Random walk, runs test, serial correlation, filter rules'],
 ['2. Semi-strong form', 'All public information (past prices + results, dividends, bonus, splits, news)', 'Technical and fundamental analysis', 'Event studies (price reaction to announcements)'],
 ['3. Strong form', 'All information: public and private (insider)', 'Nobody, not even insiders', 'Insider trading, mutual fund performance']])}
<p class="small">Strong form includes semi-strong, which includes weak form.</p>
<p><b>Reasons for inefficiency (with examples):</b></p><ol>
<li><b>Insider trading and information asymmetry:</b> insiders trade before results are announced.</li>
<li><b>Behavioural biases:</b> herd behaviour, overconfidence and panic create bubbles and crashes (dot-com bubble 2000, global crisis 2008).</li>
<li><b>Manipulation and scams:</b> Harshad Mehta scam (1992), Ketan Parekh scam (2001).</li>
<li><b>Transaction costs, taxes, limited arbitrage:</b> small mispricings are not worth correcting.</li>
<li><b>Thin trading:</b> small, illiquid shares; information spreads slowly.</li>
<li><b>Market anomalies:</b> January effect, small-firm effect, low P/E effect.</li></ol>
<p><b>Implication:</b> if the market is efficient, passive investing (index funds) is better. If it is inefficient, analysis and active management can earn alpha. <b>Conclusion:</b> the Indian market is broadly weak-form to semi-strong efficient. SEBI's insider-trading and disclosure rules improve efficiency.</p>`));

A.push(Q('5. CAPM', '[BBA-310 Q5 (12.5), Q4(a) · MS-225 Q5(a), Q6]', 'What is the Capital Asset Pricing Model? State its assumptions, how it helps in equity valuation (with an illustration) and its limitations.',
`<p><b>Meaning:</b> Given by <b>William Sharpe (1964)</b>, with John Lintner and Jan Mossin. CAPM gives the relationship between <b>systematic risk (β)</b> and the <b>required return</b> of a security:</p>
$$E(R_i)=R_f+\\beta_i\\,[E(R_m)-R_f]\\qquad R_f=\\text{risk-free rate},\\ E(R_m)-R_f=\\text{market risk premium}$$
<div class="two"><div><b>Assumptions:</b><ol>
<li>Investors are rational and risk-averse.</li><li>They decide on expected return and SD only.</li><li>Single holding period; same expectations for all (homogeneous).</li>
<li>Unlimited borrowing and lending at the risk-free rate.</li><li>No taxes or transaction costs.</li><li>Assets are divisible and marketable; perfect competition, so no investor can move prices.</li><li>Information is free and available to all.</li></ol></div>
<div><b>Use in equity valuation:</b><ol><li>Gives the required return (cost of equity $k_e$), which is the discount rate in the dividend model.</li>
<li>SML test: expected return &gt; CAPM return means undervalued, so buy; less means overvalued, so sell.</li><li>Evaluating funds (Jensen's alpha) and projects.</li></ol>
<b>Limitations:</b> β comes from past data and is unstable; Rf and Rm are hard to estimate; assumptions are unrealistic (no tax, unlimited borrowing at Rf); only one factor (APT uses many); the true market portfolio cannot be observed.</div></div>
<p><b>Illustration 1 (MS-225 Q5a):</b> Rf = 3%, market risk premium = 5%, β (Dell) = 1.2, β (General Mills) = 0.8.
$$\\text{Dell}=3+1.2(5)=\\mathbf{9\\%}\\qquad \\text{General Mills}=3+0.8(5)=\\mathbf{7\\%}$$</p>
<p><b>Illustration 2 (BBA-310 Q4a, Megatron Ltd):</b> D₀ = ₹2.60, g = 8%, price = ₹30, β = 1.60, Rm = 13%, Rf = 8%. By how much should the price rise to reach equilibrium?</p>
$$\\begin{aligned}
&k_e=R_f+\\beta(R_m-R_f)=8+1.6(13-8)=16\\%\\\\
&D_1=D_0(1+g)=2.60\\times1.08=2.808\\\\
&P_0=\\frac{D_1}{k_e-g}=\\frac{2.808}{0.16-0.08}=35.10\\\\
&\\text{Rise}=\\frac{35.10-30}{30}\\times100=\\mathbf{17\\%}\\quad(\\text{the share is undervalued at } 30)
\\end{aligned}$$`));

A.push(Q('6. Share valuation (dividend discount model and P/E)', '[MS-225 Q6, Q8(a) · BBA-310 Q4(a)]', 'Value a share using the dividend discount model; find the expected return and the cost of equity.',
`$$\\text{No growth: } P_0=\\frac{D}{k_e}\\qquad \\text{Constant growth (Gordon): } P_0=\\frac{D_1}{k_e-g},\\ D_1=D_0(1+g)\\qquad k_e=\\frac{D_1}{P_0}+g$$
<p><b>MS-225 Q6:</b> XYZ will pay a dividend of 1 next year; growth 10%; price 20. (a) Expected return? (b) CAPM says the required return is 13%. What will the market do, and what is the new price?</p>
$$\\begin{aligned}
&\\text{(a) } r=\\frac{D_1}{P_0}+g=\\frac{1}{20}+0.10=0.05+0.10=\\mathbf{15\\%}\\\\
&\\text{(b) } 15\\%>13\\% \\Rightarrow \\text{undervalued} \\Rightarrow \\text{investors buy, price rises to } P_0=\\frac{1}{0.13-0.10}=\\mathbf{33.33}
\\end{aligned}$$
<p><b>MS-225 Q8(a):</b> ABC Ltd: price ₹100, dividend ₹5, growth 10%. $k_e=\\dfrac{5}{100}+0.10=\\mathbf{15\\%}$.</p>
<p><b>Relative valuation (P/E):</b> Value = EPS × P/E. If EPS = ₹8 and the industry P/E = 15, value = 8 × 15 = <b>₹120</b>. If the market price is below 120, the share is undervalued.<br>
<b>Two-stage model (formula only):</b> $P_0=\\sum_{t=1}^{n}\\dfrac{D_t}{(1+k)^t}+\\dfrac{D_{n+1}/(k-g)}{(1+k)^n}$ (high growth for n years, then constant growth).</p>`));

A.push(Q('7. CML vs SML; over/undervalued shares', '[BBA-310 Q1(d) · MS-225 SML questions]', 'Distinguish between the Capital Market Line and the Security Market Line. Find which stocks are under- or overvalued.',
`$$\\text{CML: } E(R_p)=R_f+\\frac{E(R_m)-R_f}{\\sigma_m}\\,\\sigma_p\\qquad\\qquad \\text{SML: } E(R_i)=R_f+\\beta_i\\,[E(R_m)-R_f]$$
<div class="two w"><div>${T(['Basis', 'CML', 'SML'], [
 ['Risk on x-axis', 'Total risk (σ)', 'Systematic risk (β)'],
 ['Applies to', 'Efficient portfolios only', 'All securities and portfolios'],
 ['Slope', '(Rm − Rf) / σm (price of risk)', 'Rm − Rf (market risk premium)'],
 ['Use', 'Mixing the risk-free asset with the market portfolio', 'Pricing securities; finding over/undervalued'],
 ['Comes from', 'Markowitz + risk-free asset', 'CAPM']])}</div><div>${svgSML}</div></div>
<p><b>MS-225:</b> Rf = 10%, Rm = 14%. Required return = 10 + β(14 − 10).</p>
${T(['Stock', 'Actual return', 'β', 'Required (CAPM)', 'Result'], [
 ['U', '20%', '0.85', '10 + 0.85(4) = 13.4%', '20 &gt; 13.4 → <b>undervalued, buy</b>'],
 ['N', '25%', '1.25', '10 + 1.25(4) = 15.0%', '25 &gt; 15 → <b>undervalued, buy</b>'],
 ['D', '3.4%', '−0.20', '10 − 0.20(4) = 9.2%', '3.4 &lt; 9.2 → <b>overvalued, sell</b>']])}
<p class="small"><b>Same method, the A–E table</b> (T-bills 9%, NIFTY 13%): required A 15.8, B 14.6, C 13.4, D 12.8, E 13.2 → <b>A, C, E undervalued; B, D overvalued</b>.</p>`));

A.push(Q('8. Investment vs speculation vs gambling', '[BBA-310 Q1(a)]', 'How is investment different from gambling and speculation?',
`${T(['Basis', 'Investment', 'Speculation', 'Gambling'], [
 ['Meaning', 'Committing money now for a reasonable return over time', 'Buying or selling to profit from short-term price changes', 'Betting money on an uncertain event, based on luck'],
 ['Time', 'Long (years)', 'Short (days or weeks)', 'Very short (one event)'],
 ['Risk', 'Low to moderate', 'High', 'Very high'],
 ['Return', 'Moderate and regular (interest, dividend + growth)', 'High capital gain, if right', 'Very high, or total loss'],
 ['Basis of decision', 'Fundamental analysis', 'Tips, technical analysis, rumours', 'Chance'],
 ['Funds', 'Own funds', 'Often borrowed (margin)', 'Own funds'],
 ['Value to economy', 'Provides capital', 'Adds liquidity', 'Unproductive; often illegal'],
 ['Example', 'SIP in an index fund for 10 years', 'Buying a share today to sell after next week\'s results', 'Lottery, betting, casino']])}
<p><b>Conclusion:</b> an investor relies on analysis and time, a speculator on price swings, and a gambler on luck.</p>`));

A.push(Q('9. Mutual funds: NAV, types, ETF vs MF, money market MF', '[BBA-310 Q1(e), Q1(f), Q8]', 'What is NAV and how is it computed? What are ETFs and how do they differ from mutual funds? What are money market mutual funds?',
`<p><b>Mutual fund:</b> a trust that pools money from many investors and invests it in securities according to the scheme's objective. It is managed by an asset management company (AMC) and regulated by SEBI (Mutual Fund Regulations, 1996). Investors get units.</p>
$$\\text{NAV per unit}=\\frac{\\text{Market value of investments}+\\text{Cash and receivables}-\\text{Liabilities and expenses}}{\\text{Number of units outstanding}}$$
<p>NAV is computed at the end of every business day. <i>Example:</i> investments ₹52 cr, cash ₹3 cr, liabilities ₹5 cr, units 4 cr → NAV = (52 + 3 − 5) / 4 = <b>₹12.50</b>.</p>
<p><b>Classification:</b> <i>by structure</i>: open-ended, close-ended, interval. <i>By objective</i>: equity/growth, debt/income, hybrid/balanced, money market (liquid), index funds, ELSS (tax saving), sectoral, ETFs.<br>
<b>Advantages:</b> diversification, professional management, liquidity, small amounts via SIP, SEBI regulation, tax benefit (ELSS). <b>Disadvantages:</b> expense ratio and exit load, no control over the portfolio, market risk, depends on the fund manager.</p>
${T(['Basis', 'ETF (exchange-traded fund)', 'Mutual fund'], [
 ['Where traded', 'On the stock exchange (NSE/BSE), like a share', 'Bought from and sold to the AMC'],
 ['Price', 'Market price, changes during the day', 'NAV, once a day'],
 ['Management', 'Mostly passive (tracks an index)', 'Active or passive'],
 ['Cost (expense ratio)', 'Very low', 'Higher for active funds'],
 ['Demat account', 'Needed', 'Not needed'],
 ['SIP', 'Usually not', 'Available']])}
<p><b>Money market mutual funds (MMMFs):</b> invest in short-term (up to 1 year) money market instruments: Treasury bills, commercial paper, certificates of deposit, call money and repo. Units are bought from and redeemed with the AMC (not traded like shares), and the underlying instruments trade in the money market. <b>Importance in portfolio balancing:</b> ① high liquidity ② low risk and stable value ③ a place to park surplus cash ④ better return than a savings account ⑤ reduces overall portfolio risk and gives cash for new opportunities.</p>`));

A.push(Q('10. Bonds: value, YTM, coupon vs zero-coupon, risks', '[BBA-310 Q1(b), Q4(c) · MS-225 Q2(a)]', 'What is yield to maturity and why is it important? Distinguish between coupon and non-coupon bonds. Value a bond.',
`$$\\text{Bond value } V_0=\\sum_{t=1}^{n}\\frac{C}{(1+k)^t}+\\frac{F}{(1+k)^n}=C\\times PVIFA_{k,n}+F\\times PVIF_{k,n}$$
<p><i>Example:</i> face value ₹1,000, coupon 10%, 3 years, required return 12%:
$V_0=100(2.4018)+1000(0.7118)=240.18+711.78=\\mathbf{₹\\,951.96}$ (below face value because 12% &gt; 10%).</p>
<p><b>Yield to maturity (YTM):</b> the return earned if a bond is bought at its current price and held until maturity. It is the discount rate that makes the PV of all coupons and the face value equal to the price.
$$\\text{YTM (approx.)}=\\frac{C+\\dfrac{F-P}{n}}{\\dfrac{F+P}{2}}\\quad \\text{e.g. } \\frac{100+\\frac{1000-950}{5}}{\\frac{1000+950}{2}}=\\frac{110}{975}=\\mathbf{11.28\\%}$$
<b>Importance:</b> ① compares bonds with different coupons and maturities ② if YTM &gt; required return, buy ③ shows that price and yield move inversely ④ used to price new issues. <b>YTC / YTP:</b> the same calculation up to the call date or put date.</p>
${T(['Basis', 'Coupon bond', 'Zero-coupon (non-coupon) bond'], [
 ['Interest', 'Fixed coupon paid periodically', 'No periodic interest'],
 ['Issue price', 'At or near face value', 'At a deep discount to face value'],
 ['Return', 'Coupons + any capital gain', 'Face value − issue price'],
 ['Reinvestment risk', 'Yes (coupons must be reinvested)', 'None'],
 ['Sensitivity to interest rates', 'Lower', 'Higher'],
 ['Example', '10% bond of ₹1,000 face value', 'Treasury bills, deep-discount bonds: ₹1,000 due in 5 years at 8% → 1000/1.08⁵ = ₹680.58']])}
<p><b>Bond risks:</b> interest-rate (price) risk, reinvestment risk, default/credit risk, inflation risk, call risk, liquidity risk. <b>Yield curve:</b> a graph of yields against maturity for similar bonds: normal (upward sloping), inverted (downward, signals recession) or flat.</p>`));

A.push(Q('11. Portfolio return and risk (two stocks)', '[MS-225 Feb 23 Q1: full question]', 'Boom is twice as likely as recession (p = ⅔ and ⅓). Returns: A = 6% (recession), 10% (boom); B = 40%, −2%. Find (a) E(R) of A and B, (b) variance and SD, (c) E(R) of a 50/50 portfolio, (d) E(R) of 10% A / 90% B, (e) covariance, (f) correlation, (g) portfolio variance using covariance, (h) the same variance directly.',
`$$\\begin{aligned}
&\\text{(a) } E(A)=\\tfrac13(6)+\\tfrac23(10)=\\mathbf{8.67\\%}\\qquad E(B)=\\tfrac13(40)+\\tfrac23(-2)=\\mathbf{12\\%}\\\\
&\\text{(b) } \\sigma_A^2=\\tfrac13(6-8.67)^2+\\tfrac23(10-8.67)^2=\\mathbf{3.56},\\ \\sigma_A=\\mathbf{1.89\\%}\\\\
&\\phantom{\\text{(b) }}\\sigma_B^2=\\tfrac13(40-12)^2+\\tfrac23(-2-12)^2=261.33+130.67=\\mathbf{392},\\ \\sigma_B=\\mathbf{19.80\\%}\\\\
&\\text{(c) } E(R_p)=0.5(8.67)+0.5(12)=\\mathbf{10.33\\%}\\qquad \\text{(d) } 0.1(8.67)+0.9(12)=\\mathbf{11.67\\%}\\\\
&\\text{(e) } Cov_{AB}=\\tfrac13(6-8.67)(40-12)+\\tfrac23(10-8.67)(-2-12)=-24.89-12.44=\\mathbf{-37.33}\\\\
&\\text{(f) } \\rho_{AB}=\\frac{Cov_{AB}}{\\sigma_A\\sigma_B}=\\frac{-37.33}{1.89\\times19.80}=\\mathbf{-1}\\ (\\text{perfect negative})\\\\
&\\text{(g) } \\sigma_p^2=w_A^2\\sigma_A^2+w_B^2\\sigma_B^2+2w_Aw_B\\,Cov_{AB}=0.25(3.56)+0.25(392)+2(0.25)(-37.33)=\\mathbf{80.22}\\\\
&\\text{(h) } R_p:\\ \\text{recession } 0.5(6)+0.5(40)=23,\\ \\text{boom } 0.5(10)+0.5(-2)=4\\\\
&\\phantom{\\text{(h) }}\\sigma_p^2=\\tfrac13(23-10.33)^2+\\tfrac23(4-10.33)^2=\\mathbf{80.22}\\ (\\text{same}),\\quad \\sigma_p=\\mathbf{8.96\\%}
\\end{aligned}$$
<p class="small"><b>Also useful:</b> CV(A) = 1.89/8.67 = 0.22, CV(B) = 19.80/12 = 1.65, so A has less risk per unit of return. Holding period return = (D + P₁ − P₀)/P₀, e.g. (5 + 110 − 100)/100 = 15%. For three assets, add every pair: $\\sigma_p^2=\\sum w_i^2\\sigma_i^2+2\\sum w_iw_j\\,Cov_{ij}$.</p>`));

A.push(Q('12. Markowitz model and efficient frontier', '[BBA-310 Q4(b) · MS-225 Q2(c)]', 'What is an efficient frontier portfolio and how is it created? What is the minimum-risk portfolio?',
`<p><b>Markowitz model (1952), modern portfolio theory:</b> a portfolio's risk depends not only on each security's risk but on the <b>correlation</b> between them. By combining securities with low correlation, risk can be cut without cutting return.<br>
<b>Assumptions:</b> investors are risk-averse; they decide on expected return and variance; they prefer more return for the same risk and less risk for the same return; single period.</p>
$$E(R_p)=\\sum w_iR_i\\qquad \\sigma_p^2=w_A^2\\sigma_A^2+w_B^2\\sigma_B^2+2w_Aw_B\\,\\rho_{AB}\\,\\sigma_A\\sigma_B$$
<div class="two"><div><p><b>Efficient portfolio:</b> gives the highest return for a given risk, or the lowest risk for a given return.<br>
<b>How the efficient frontier is created:</b> ① estimate the return, SD and correlations of the securities ② form all possible combinations (the feasible set) ③ plot each on a risk–return graph ④ the upper-left boundary from the minimum-variance portfolio (MVP) upward is the <b>efficient frontier</b>. Every portfolio below it is dominated.<br>
<b>Optimum portfolio:</b> the point where the investor's highest <b>indifference curve</b> touches the efficient frontier.</p></div><div>${svgEF}</div></div>
<p><b>Minimum-risk portfolio (two assets):</b> $w_A=\\dfrac{\\sigma_B^2-Cov_{AB}}{\\sigma_A^2+\\sigma_B^2-2Cov_{AB}}$. <i>Example:</i> σA = 10, σB = 16, ρ = 0.5, so Cov = 0.5 × 10 × 16 = 80. Then $w_A=\\dfrac{256-80}{100+256-160}=\\dfrac{176}{196}=\\mathbf{0.898}$ and $w_B=\\mathbf{0.102}$.<br>
<i>Portfolio risk example:</i> wA = 0.6, wB = 0.4, RA = 12%, RB = 18% → Rp = 7.2 + 7.2 = <b>14.4%</b>; σp² = 36 + 40.96 + 38.4 = 115.36, so σp = <b>10.74%</b>.<br>
<b>Limitations:</b> needs many estimates (n(n−1)/2 covariances), past data may not repeat, and it ignores taxes and costs.</p>`));

A.push(Q('13. Sharpe, Treynor and Jensen measures', '[BBA 211 syllabus, Unit IV: likely new numerical]', 'Evaluate the performance of managed funds using the Sharpe, Treynor and Jensen measures.',
`$$\\text{Sharpe}=\\frac{R_p-R_f}{\\sigma_p}\\qquad \\text{Treynor}=\\frac{R_p-R_f}{\\beta_p}\\qquad \\text{Jensen } \\alpha=R_p-[R_f+\\beta_p(R_m-R_f)]$$
<p><b>Sharpe:</b> excess return per unit of <b>total</b> risk (σ); use for a fully diversified investor's whole portfolio. <b>Treynor:</b> excess return per unit of <b>systematic</b> risk (β); use for a part of a diversified portfolio. <b>Jensen:</b> extra return over the CAPM return; α &gt; 0 means the manager beat the market. For all three, <b>higher is better</b>.</p>
<p><b>Practice:</b> Rf = 6%, Rm = 12%. Fund X: return 15%, σ = 20%, β = 1.5. Fund Y: return 13%, σ = 10%, β = 0.8.</p>
${T(['Measure', 'Fund X', 'Fund Y', 'Better'], [
 ['Sharpe', '(15 − 6)/20 = 0.45', '(13 − 6)/10 = 0.70', 'Y'],
 ['Treynor', '(15 − 6)/1.5 = 6.00', '(13 − 6)/0.8 = 8.75', 'Y'],
 ['Jensen α', '15 − [6 + 1.5(6)] = 0', '13 − [6 + 0.8(6)] = +2.2%', 'Y']])}
<p><b>Conclusion:</b> fund Y ranks first on all three measures.</p>`));

A.push(Q('14. Technical analysis tools', '[MS-225 Q2(e) · BBA 211 syllabus Unit II]', 'Write short notes: support and resistance, head and shoulders, moving averages, other indicators.',
`<p><b>Technical analysis:</b> forecasting price movements from past price and volume. <b>Assumptions:</b> price discounts everything; prices move in trends; history repeats.</p><ol>
<li><b>Support:</b> a price level where buying stops further falls (a floor). <b>Resistance:</b> a level where selling stops further rises (a ceiling). A break through resistance is a buy signal; a break below support is a sell signal.</li>
<li><b>Head and shoulders:</b> a reversal pattern of three peaks: left shoulder, a higher head, right shoulder, all resting on a “neckline”. When price breaks below the neckline, the uptrend has ended: sell. An inverse head and shoulders signals buy.</li>
<li><b>Moving average:</b> the average of the last n closing prices (e.g. 50-day, 200-day). Price crossing above the MA is a buy signal and below is a sell signal. A 50-day MA crossing above the 200-day MA is the “golden cross” (bullish); crossing below is the “death cross” (bearish).</li>
<li><b>Advances and declines (market breadth):</b> number of rising vs falling shares; more advances confirm a bull market.</li>
<li><b>New highs and lows:</b> many 52-week highs signal strength; many new lows signal weakness.</li>
<li><b>Circuit filters:</b> daily price limits (2%, 5%, 10%, 20%) set by the exchange under SEBI to control extreme volatility.</li>
<li><b>Volume indicators:</b> volume should rise with the trend. <b>Small-investor volume</b> (odd-lot theory): small investors are usually wrong at turning points. <b>Institutional activity:</b> FII and mutual fund buying shows the direction of “smart money”.</li></ol>`));

A.push(Q('15. APT vs CAPM', '[BBA 211 syllabus Unit IV]', 'Explain Arbitrage Pricing Theory and distinguish it from CAPM.',
`<p><b>APT (Stephen Ross, 1976):</b> a security's return depends on <b>several macro-economic factors</b> (inflation, GDP growth, interest rates, oil prices), not only the market. It is based on the no-arbitrage principle: two assets with the same risk must give the same return.</p>
$$E(R_i)=R_f+b_{1}\\lambda_1+b_{2}\\lambda_2+\\dots+b_{n}\\lambda_n\\quad (b=\\text{sensitivity to a factor},\\ \\lambda=\\text{risk premium of that factor})$$
${T(['Basis', 'CAPM', 'APT'], [
 ['Given by', 'William Sharpe (1964)', 'Stephen Ross (1976)'],
 ['Factors', 'One: the market (β)', 'Many: inflation, GDP, interest rates, etc.'],
 ['Assumptions', 'Many and restrictive', 'Fewer; based on no arbitrage'],
 ['Market portfolio', 'Needed', 'Not needed'],
 ['Nature', 'Special case (single factor)', 'General multi-factor model']])}`));

A.push(Q('16. Investment options in India; asset allocation', '[BBA-310 Q3 (12.5) · BBA 211 syllabus Unit III]', 'What investment options are available to an individual investor in India? How has the list broadened in the last decade? Explain asset allocation.',
`<div class="two"><div><b>Investment avenues:</b><ol>
<li><b>Bank and post office:</b> FDs, RDs, savings, NSC, KVP.</li>
<li><b>Government schemes:</b> PPF, NPS, Sukanya Samriddhi, Senior Citizens' Savings Scheme.</li>
<li><b>Equity shares</b> (IPO and secondary market).</li>
<li><b>Bonds and debentures:</b> government securities, corporate bonds, T-bills.</li>
<li><b>Mutual funds:</b> SIP, ELSS, index funds, ETFs.</li>
<li><b>Insurance:</b> endowment, ULIPs.</li>
<li><b>Gold:</b> physical gold, gold ETFs, Sovereign Gold Bonds.</li>
<li><b>Real estate</b>, REITs and InvITs.</li>
<li><b>Derivatives:</b> futures and options.</li></ol></div>
<div><b>How the list broadened (last decade):</b> Sovereign Gold Bonds (from 2015) · REITs listed (from 2019) and InvITs · huge growth of SIPs and index funds/ETFs · mobile-app demat accounts and discount brokers · RBI Retail Direct (G-secs for individuals) · international funds · NPS opened to more people.<br><br>
<b>Asset allocation pyramid:</b> base = safe assets (cash, FDs, insurance, government bonds); middle = moderate risk (blue-chip shares, mutual funds, real estate); top = high risk (small caps, derivatives, commodities).<br>
<b>Investor life cycle:</b> accumulation (young: more equity) → consolidation (middle age: balanced) → spending/gifting (retired: debt and income).<br>
<b>Portfolio management services:</b> passive (index funds, SIP) vs active (market timing, style investing such as growth vs value).</div></div>`));

A.push(Q('17. Short notes bank', '[for a compulsory Q1 or the MS-225 Q2 type]', 'Write 3–4 lines on each.',
`<ul class="sn">
<li><b>Security analysis:</b> analysis of securities to estimate their intrinsic value, risk and return so that undervalued securities can be bought. It includes fundamental and technical analysis.</li>
<li><b>Leveraged portfolio:</b> the investor borrows at the risk-free rate and invests more than 100% of own funds in the market portfolio. It lies on the CML beyond M, with higher expected return and higher risk.</li>
<li><b>Lending portfolio:</b> part of the money is in the risk-free asset and part in the market portfolio. It lies on the CML between Rf and M.</li>
<li><b>Coefficient of determination (R²):</b> the square of the correlation with the market. It shows what % of a security's variance is explained by the market (systematic risk); 1 − R² is the unsystematic part.</li>
<li><b>Call money market:</b> the market for very short-term (overnight) borrowing and lending between banks. The rate is called the call rate, and it shows the liquidity in the banking system.</li>
<li><b>Beta (β):</b> sensitivity of a share's return to market return. β = 1 moves with the market; β &gt; 1 aggressive; β &lt; 1 defensive.</li>
<li><b>Alpha (α):</b> the return above what CAPM predicts. Positive alpha means the share or fund outperformed.</li>
<li><b>Ratio analysis (company analysis):</b> EPS, P/E, ROE, debt–equity, current ratio, dividend payout. These judge profitability, solvency and valuation.</li>
<li><b>Index fund / SIP:</b> an index fund copies an index such as the Nifty 50 at low cost (passive). A SIP invests a fixed sum every month, giving rupee-cost averaging.</li>
<li><b>Indifference curve:</b> all risk–return combinations that give an investor the same satisfaction. Steeper curves mean a more risk-averse investor.</li></ul>`));

const body = index + p8020 + `<h1>BBA211 SAPM: answer sheet (write it like this)</h1>
<p class="sub">Learn in the order on page 3. <b>[source]</b> = where the question was asked before. Every number was checked in Python. <b>How to write every answer:</b> meaning (2 lines) → headings with 5–7 points → a table for any “distinguish” question → a diagram if there is one → 1-line conclusion. Numericals: Given → formula → put the values → ∴ answer.</p>` + A.join('\n');

const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>BBA211 SAPM Answer Sheet</title><style>${css}
@page{size:A4;margin:9mm 10mm}*{box-sizing:border-box}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:"Noto Sans","DejaVu Sans",Arial,sans-serif;font-size:11pt;line-height:1.24;color:#111;margin:0}
h1{font-size:14.5pt;margin:0 0 2px;color:#0d3d8a}h2{font-size:12.5pt;margin:5px 0 2px;color:#0d3d8a}.sub{margin:0 0 4px;font-size:11pt}
p{margin:2px 0}ol,ul{margin:1px 0 2px;padding-left:20px}li{margin:0}
.box{border:1.5px solid #b06a00;background:#fff6e6;border-radius:6px;padding:3px 7px;margin:3px 0 4px}
.q{border:1.5px solid #1f5fbf;border-radius:6px;margin:0 0 6px}
.qh{background:#e6eefb;padding:3px 8px;border-radius:5px 5px 0 0;break-after:avoid}.qh .m{color:#1f5fbf;font-weight:700;font-size:11pt}.qh .cnt{background:#fff3cd;border:1px solid #e0b100;border-radius:4px;padding:0 4px;font-weight:700;font-size:11pt;white-space:nowrap}
.a{padding:1px 8px 3px}.ans{color:#b3261e}.katex{font-size:1.05em}.katex-display{margin:2px 0;text-align:left}.katex-display>.katex{text-align:left}
a{color:#0b4fb3;font-weight:700;text-decoration:none}
.ix{border-collapse:collapse;width:100%;table-layout:fixed}.ix th{background:#1f5fbf;color:#fff;text-align:left;padding:2px 4px;font-size:11pt}
.ix td{border:1px solid #b9c6dd;padding:1px 3px;line-height:1.22;vertical-align:top;font-size:11pt}.ix tr:nth-child(even) td{background:#f3f7fd}
.ix .c{text-align:center;font-weight:800}.kw{font-style:italic;color:#333}.tm{font-weight:700;white-space:nowrap}
.vh{color:#1b7a2c}.hi{color:#b06a00}.md{color:#666}.ez{color:#1b7a2c;white-space:nowrap}.em{color:#a06000;white-space:nowrap}
.t{border-collapse:collapse;width:100%;margin:3px 0;break-inside:avoid}.t th{background:#dbe6f8;text-align:left;padding:2px 5px;border:1px solid #9fb3d6;font-size:11pt}
.t td{border:1px solid #b9c6dd;padding:2px 5px;vertical-align:top;font-size:11pt}
.two{display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:start}.two.w{grid-template-columns:1.45fr 1fr}
.fig{width:100%;max-height:44mm;font-family:inherit}.small{font-size:11pt;color:#222}
.plan{border-radius:6px;padding:4px 7px;margin:4px 0}.p20{background:#e8f6ea;border:1.5px solid #1b7a2c}.p40{background:#eef0ff;border:1.5px solid #3a3ac0}
.sn li{margin-bottom:2px}.lo{color:#b3261e}.e8 td{line-height:1.16;padding-top:1px;padding-bottom:1px}.tier1 td:first-child{background:#d8f0dc!important}.tier2 td:first-child{background:#fff3cd!important}.tier3 td:first-child{background:#e3e8ff!important}
</style></head><body>${M(body)}</body></html>`;
fs.writeFileSync(OUT + '.html', html);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 718, height: 1000 } }); // 190 mm printable width
  await p.goto('file://' + OUT + '.html'); await p.emulateMedia({ media: 'print' });
  const minFont = await p.evaluate(() => { let m = 99; document.querySelectorAll('body *').forEach(e => { if (e.closest('svg') || e.closest('.katex')) return; const t = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()); if (t) m = Math.min(m, parseFloat(getComputedStyle(e).fontSize) * 0.75); }); return m; });
  const ovf = await p.evaluate(() => { const W = document.documentElement.clientWidth, bad = [];
    if (document.documentElement.scrollWidth > W) bad.push('page ' + document.documentElement.scrollWidth);
    document.querySelectorAll('td,th').forEach(e => { if (e.scrollWidth > e.clientWidth + 1) bad.push(e.textContent.slice(0, 40)); }); return bad; });
  if (ovf.length) { console.log('OVERFLOW', ovf); process.exitCode = 1; }
  await p.pdf({ path: OUT + '.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close(); console.log('ok, min font pt =', minFont);
})();
