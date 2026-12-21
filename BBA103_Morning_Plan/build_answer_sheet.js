const katex = require('katex'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const OUT = '/home/user/Video-Editing/BBA103_Morning_Plan/BBA103 Answer Sheet';
const fdir = path.join(__dirname, 'node_modules/katex/dist/fonts');
let css = fs.readFileSync(path.join(__dirname, 'node_modules/katex/dist/katex.min.css'), 'utf8');
css = css.replace(/src:url\(fonts\/([^)]+?)\.woff2\)[^;}]*/g, (m, f) =>
  'src:url(data:font/woff2;base64,' + fs.readFileSync(path.join(fdir, f + '.woff2')).toString('base64') + ') format("woff2")');
const M = s => s.replace(/\$\$([\s\S]+?)\$\$/g, (m, t) => katex.renderToString(t, { displayMode: true, throwOnError: true }))
               .replace(/\$([^$]+?)\$/g, (m, t) => katex.renderToString(t, { throwOnError: true }));
const Q = (no, marks, q, ans) => `<div class="q"><div class="qh"><b>${no}</b> <span class="m">${marks}</span> ${q}</div><div class="a"><b>Ans.</b>${ans}</div></div>`;

const Y = (id, t, a, b) => `<a href="https://www.youtube.com/watch?v=${id}&t=${t}s">▶ youtu.be/${id}</a><br><span class="tm">Start ${a} → Stop ${b}</span>`;
const rows = [
 ['1','Cost function: AC, MC, actual cost of next unit','cost function average cost marginal cost next unit',Y('uPp1QZZKc8E',0,'0:00','5:23')+' (Eng)','6 (any-5 paper)<br>10 (Q1-compulsory paper)','<b class="vh">Very high</b><br>3/3, same numbers'],
 ['2','AP: sum of numbers divisible by 3','sum of numbers between 250 and 1000 divisible by 3',Y('yhEgHT7-O9Q',3,'0:03','3:32')+' (Hindi, exact Q)','6 / 5','<b class="vh">Very high</b><br>3/3, same numbers'],
 ['3','AP: first term from d and t₇','AP common difference nth term first term','No clip needed (1 formula)','6','<b class="hi">High</b><br>2/3, same numbers'],
 ['4','Chain rule: y = √u','chain rule dy/du du/dx y = root u',Y('7gKRqoOeyPA',14,'0:14','0:30')+' (chain step)','6 / 5','<b class="vh">Very high</b><br>3/3, same numbers'],
 ['5','Implicit differentiation: x³ + y³ = xy','implicit differentiation x^3 + y^3 = 3xy',Y('7gKRqoOeyPA',0,'0:00','1:46')+' (Eng)','6','<b class="hi">High</b><br>2/3, same numbers'],
 ['6','Consumer\'s surplus (integration)','consumer surplus integration demand function hindi',Y('rORLQUuVOSg',36,'0:36','7:02')+' (Hindi)','6 / 5','<b class="vh">Very high</b><br>3/3 (2 with same numbers)'],
 ['7','Consumer\'s surplus, linear demand','consumer surplus p = 100 − 8x','Same clip as row 6','6','<b class="md">Medium</b><br>1/3'],
 ['8','Area under a curve: y = x², x = 2 to 3','area under curve definite integration y = x^2','No clip needed (same rule as row 6)','6','<b class="hi">High</b><br>2/3, same numbers'],
 ['9','Depreciation: sum-of-years\'-digits (SYD), matrix','sum of years digits depreciation matrix two machines',Y('-tZyJaxhif4',395,'6:35','13:26')+' (Eng)','6','<b class="hi">High</b><br>2/3, same numbers'],
 ['10','Arrangements: vowels together (ACCOUNTANT)','arrangements vowels together repeated letters',Y('Cbkm4HLy41M',500,'8:20','13:10')+' (Eng)','6','<b class="vh">Very high</b> (type)<br>3/3, new word each time'],
 ['11','Arrangements: no two vowels together (EXAMINATION)','no two vowels together gap method permutation',Y('7CCDN4q3Ud4',534,'8:54','10:42')+' (Eng)','6','<b class="md">Medium</b><br>1/3 exact, type 3/3'],
 ['12','Short: MATHEMATICS, cricket team (nCr)','permutation repeated letters MATHEMATICS; combination cricket team captain','Row 10 clip covers repeats','5 each','<b class="md">Medium</b><br>Q1-compulsory paper only'],
];
const skip = [
 ['Cayley–Hamilton theorem (A³ − 7A² − 5A + 13I = O, A⁻¹)','cayley hamilton theorem 3x3 matrix inverse','6 / 10','3/3, very long'],
 ['Gauss–Jordan / Cramer\'s rule (3 equations)','gauss jordan method 3 equations / cramer rule 3x3','6 / 10','3/3, long'],
 ['Mathematical induction (1³ + … + n³, 1 + … + n)','mathematical induction sum of cubes','6 / 10','3/3, medium'],
 ['Integration by parts (∫x log x, ∫log x/√x)','integration by parts x log x','6 / 10','3/3, medium'],
 ['Absolute max/min on [a, b]','absolute maximum minimum closed interval','6 / 5','3/3, new function each time'],
];
const index = `<h1>BBA103 Business Mathematics: index of repeated questions</h1>
<p class="sub"><b>Chance</b> = how many of the last 3 papers (Jan 2024, Dec 2024, Jan 2026) asked it. This is a prediction, not a guarantee. <b>Marks</b>: "any 5 of 8" paper / "Q1 compulsory" paper. Links open at the start time. Stop at the stop time. <b>Ans.</b> = the answer number on page 3 onward.</p>
<table class="ix"><tr><th>Ans.</th><th>Topic keyword</th><th>Search on YouTube</th><th>Video (start → stop)</th><th>Marks</th><th>Chance</th></tr>
${rows.map(r => `<tr><td class="c">${r[0]}</td><td><b>${r[1]}</b></td><td class="kw">${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td></tr>`).join('')}
</table>
<h2>Also repeated, but long: skip unless you have spare time</h2>
<table class="ix"><tr><th>Topic keyword</th><th>Search on YouTube</th><th>Marks</th><th>Chance</th></tr>
${skip.map(r => `<tr><td><b>${r[0]}</b></td><td class="kw">${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}
</table>
<p class="sub" style="margin-top:4px"><b>Order to learn:</b> 1 → 2 → 3 → 4 → 5 → 6 → 8 → 9 → 10 → 11. In the hall, attempt these first and write the formula line every time: it earns method marks.</p>
<div style="break-after:page"></div>`;
const body = index + `
<h1>BBA103 Business Mathematics: answer sheet for the repeated questions</h1>
<p class="sub">Write it exactly like this: <b>Given → formula → put the values → ∴ answer</b>. Every answer was checked in Python. Order = what to learn first.</p>
${Q('1. Cost', '[Jan 24 Q4a · Dec 24 Q5 · Jan 26 Q4a]', 'The total cost $C(x)=1500+30x+x^2$. Find (i) AC (ii) MC (iii) MC when 20 units are produced (iv) the actual cost of producing the 21st unit.',
`$$\\begin{aligned}
&\\text{Given } C(x)=1500+30x+x^2\\\\
\\text{(i)}\\;& AC=\\frac{C(x)}{x}=\\frac{1500+30x+x^2}{x}=\\frac{1500}{x}+30+x\\\\
\\text{(ii)}\\;& MC=\\frac{dC}{dx}=\\frac{d}{dx}\\left(1500+30x+x^2\\right)=30+2x\\\\
\\text{(iii)}\\;& \\text{At } x=20:\\; MC=30+2(20)=₹\\,70\\\\
\\text{(iv)}\\;& \\text{Cost of 21st unit}=C(21)-C(20)\\\\
& C(21)=1500+30(21)+(21)^2=1500+630+441=2571\\\\
& C(20)=1500+30(20)+(20)^2=1500+600+400=2500\\\\
&\\therefore\\ \\text{Cost of 21st unit}=2571-2500=₹\\,71
\\end{aligned}$$`)}
${Q('2. AP sum', '[all 3 papers]', 'Find the sum of all natural numbers between 250 and 1000 which are exactly divisible by 3.',
`$$\\begin{aligned}
&\\text{Numbers: } 252,\\,255,\\,258,\\,\\dots,\\,999 \\;\\Rightarrow\\; a=252,\\; d=3,\\; l=999\\\\
& l=a+(n-1)d \\;\\Rightarrow\\; 999=252+(n-1)3 \\;\\Rightarrow\\; n-1=\\frac{747}{3}=249 \\;\\Rightarrow\\; n=250\\\\
& S_n=\\frac{n}{2}(a+l)=\\frac{250}{2}(252+999)=125\\times1251\\\\
&\\therefore\\ S=1{,}56{,}375
\\end{aligned}$$`)}
${Q('3. AP first term', '[Jan 24 Q1b · Jan 26 Q1b]', 'The common difference of an A.P. is 3 and its 7th term is 11. Find the first term.',
`$$\\begin{aligned}
&\\text{Given } d=3,\\; t_7=11.\\quad t_n=a+(n-1)d\\\\
& t_7=a+6d \\;\\Rightarrow\\; 11=a+6(3)=a+18\\\\
&\\therefore\\ a=11-18=-7
\\end{aligned}$$`)}
${Q('4. Chain rule', '[all 3 papers]', 'If $y=\\sqrt{u}$ and $u=5+7x+x^3$, find $\\dfrac{dy}{dx}$.',
`$$\\begin{aligned}
& y=\\sqrt{u}=u^{1/2} \\;\\Rightarrow\\; \\frac{dy}{du}=\\frac{1}{2}u^{-1/2}=\\frac{1}{2\\sqrt{u}}\\\\
& u=5+7x+x^3 \\;\\Rightarrow\\; \\frac{du}{dx}=7+3x^2\\\\
& \\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx}=\\frac{7+3x^2}{2\\sqrt{u}}\\\\
&\\therefore\\ \\frac{dy}{dx}=\\frac{7+3x^2}{2\\sqrt{5+7x+x^3}}
\\end{aligned}$$`)}
${Q('5. Implicit', '[Jan 24 Q3b · Jan 26 Q3b]', 'If $x^3+y^3=xy$, find $\\dfrac{dy}{dx}$.',
`$$\\begin{aligned}
&\\text{Differentiating both sides w.r.t. } x:\\\\
& 3x^2+3y^2\\frac{dy}{dx}=x\\frac{dy}{dx}+y \\qquad (\\text{product rule on } xy)\\\\
& \\left(3y^2-x\\right)\\frac{dy}{dx}=y-3x^2\\\\
&\\therefore\\ \\frac{dy}{dx}=\\frac{y-3x^2}{3y^2-x}
\\end{aligned}$$`)}
${Q('6. Consumer\'s surplus', '[Dec 24 Q1e · Jan 26 Q6a]', 'The demand law is $p=20-2x-x^2$. Find the consumer\'s surplus when the demand $x_0=3$.',
`$$\\begin{aligned}
& \\text{At } x_0=3:\\; p_0=20-2(3)-(3)^2=5\\\\
& CS=\\int_0^{x_0} p\\,dx-p_0x_0=\\int_0^3\\left(20-2x-x^2\\right)dx-5\\times3\\\\
&\\phantom{CS}=\\left[20x-x^2-\\frac{x^3}{3}\\right]_0^3-15=(60-9-9)-15\\\\
&\\therefore\\ CS=27
\\end{aligned}$$`)}
${Q('7. Consumer\'s surplus', '[Jan 24 Q6a]', 'The demand law is $p=100-8x$. Find the consumer\'s surplus when the market price $p_0=4$.',
`$$\\begin{aligned}
& 4=100-8x_0 \\;\\Rightarrow\\; x_0=12\\\\
& CS=\\int_0^{12}(100-8x)\\,dx-4\\times12=\\left[100x-4x^2\\right]_0^{12}-48\\\\
&\\phantom{CS}=1200-576-48\\\\
&\\therefore\\ CS=576
\\end{aligned}$$`)}
${Q('8. Area', '[Jan 24 Q6b · Jan 26 Q6b]', 'Find the area bounded by $y=x^2$, the x-axis and the lines $x=2$ and $x=3$.',
`$$\\begin{aligned}
& A=\\int_2^3 y\\,dx=\\int_2^3 x^2\\,dx=\\left[\\frac{x^3}{3}\\right]_2^3=\\frac{27}{3}-\\frac{8}{3}\\\\
&\\therefore\\ A=\\frac{19}{3}\\ \\text{sq. units}
\\end{aligned}$$`)}
${Q('9. Depreciation (SYD)', '[Jan 24 Q8a · Jan 26 Q8a]', 'Two machines $M_1$ and $M_2$ cost ₹45,000 and ₹30,000. Life 5 years, scrap nil. Find the depreciation each year by the sum-of-years\'-digits method, using matrix notation.',
`$$\\begin{aligned}
&\\text{Sum of years' digits}=\\frac{n(n+1)}{2}=\\frac{5\\times6}{2}=15;\\quad \\text{rates: } \\tfrac{5}{15},\\tfrac{4}{15},\\tfrac{3}{15},\\tfrac{2}{15},\\tfrac{1}{15}\\\\
& D=\\begin{bmatrix}5/15\\\\4/15\\\\3/15\\\\2/15\\\\1/15\\end{bmatrix}\\begin{bmatrix}45000 & 30000\\end{bmatrix}
=\\begin{bmatrix}15000 & 10000\\\\12000 & 8000\\\\9000 & 6000\\\\6000 & 4000\\\\3000 & 2000\\end{bmatrix}
\\begin{matrix}\\leftarrow\\text{Year 1}\\\\ \\\\ \\vdots\\\\ \\\\ \\leftarrow\\text{Year 5}\\end{matrix}\\\\
&\\therefore\\ \\text{Column 1 is } M_1 \\text{ (total 45,000); column 2 is } M_2 \\text{ (total 30,000).}
\\end{aligned}$$`)}
${Q('10. Arrangements', '[Jan 26 Q2b]', 'How many arrangements of ACCOUNTANT? In how many are the vowels together?',
`$$\\begin{aligned}
&\\text{10 letters: A(2), C(2), N(2), T(2), O, U}\\\\
&\\text{(i) Total}=\\frac{10!}{2!\\,2!\\,2!\\,2!}=\\frac{3628800}{16}=226800\\\\
&\\text{(ii) Vowels (A,O,U,A) as one letter: } \\frac{7!}{2!\\,2!\\,2!}\\times\\frac{4!}{2!}=630\\times12=7560
\\end{aligned}$$`)}
${Q('11. Arrangements', '[Jan 24 Q2b]', 'How many arrangements of EXAMINATION? In how many are no two vowels together?',
`$$\\begin{aligned}
&\\text{11 letters: A(2), I(2), N(2), E, X, M, T, O}\\\\
&\\text{(i) Total}=\\frac{11!}{2!\\,2!\\,2!}=\\frac{39916800}{8}=4989600\\\\
&\\text{(ii) Consonants X, M, N, T, N: } \\frac{5!}{2!}=60.\\ \\text{They make 6 gaps for 6 vowels: } {}^6C_6\\times\\frac{6!}{2!\\,2!}=180\\\\
&\\therefore\\ \\text{No two vowels together}=60\\times180=10800
\\end{aligned}$$`)}
${Q('12. Short (Dec 24 Q1)', '[5 marks each]', 'MATHEMATICS arrangements; cricket team of 11 from 12 (captain in / out).',
`$$\\begin{aligned}
&\\text{MATHEMATICS: M(2), A(2), T(2) } \\Rightarrow \\frac{11!}{2!\\,2!\\,2!}=4989600\\\\
&{}^{12}C_{11}=12;\\quad \\text{captain in: } {}^{11}C_{10}=11;\\quad \\text{captain out: } {}^{11}C_{11}=1
\\end{aligned}$$`)}
`;
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>BBA103 Answer Sheet</title><style>${css}
@page{size:A4;margin:9mm 10mm}*{box-sizing:border-box}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:"Noto Sans","DejaVu Sans",Arial,sans-serif;font-size:11.5pt;line-height:1.25;color:#111;margin:0}
h1{font-size:15pt;margin:0 0 2px}.sub{margin:0 0 6px;font-size:11pt}
.q{border:1.5px solid #1f5fbf;border-radius:6px;margin:0 0 6px;break-inside:avoid}
.qh{background:#e6eefb;padding:3px 8px;border-radius:5px 5px 0 0}.qh .m{color:#1f5fbf;font-weight:700;font-size:11pt}
.a{padding:0 8px 2px}.a>b{color:#b3261e}.katex{font-size:1.08em}.katex-display{margin:2px 0;text-align:left}
.katex-display>.katex{text-align:left}
h2{font-size:13pt;margin:8px 0 3px}a{color:#0b4fb3;font-weight:700;text-decoration:none}
.ix{border-collapse:collapse;width:100%}.ix th{background:#1f5fbf;color:#fff;text-align:left;padding:3px 5px;font-size:11pt}
.ix td{border:1px solid #b9c6dd;padding:3px 5px;vertical-align:top;font-size:11pt}.ix tr:nth-child(even) td{background:#f3f7fd}
.ix .c{text-align:center;font-weight:800}.kw{font-style:italic;color:#333}.tm{font-weight:700;white-space:nowrap}
.vh{color:#1b7a2c}.hi{color:#b06a00}.md{color:#666}
</style></head><body>${M(body)}</body></html>`;
fs.writeFileSync(OUT + '.html', html);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + OUT + '.html'); await p.emulateMedia({ media: 'print' });
  await p.pdf({ path: OUT + '.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close(); console.log('ok');
})();
