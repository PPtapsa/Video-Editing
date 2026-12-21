# BBA103 Morning Plan: decisions, checks and fallbacks

Built 20 Dec 2026 for the 2-hour session on 21 Dec 2026 (exam: Tue 22 Dec 2026, 10:00 AM).

## Files in this folder
- `BBA103 Morning 2-Hour Plan.pdf`: the printable plan (A4, colour, 4 pages, smallest text 11 pt, measured by the render script).
- `BBA103 Morning 2-Hour Plan.html`: the source of the PDF. It opens in any browser and its links are clickable.
- `verify.py` and `verify_output.txt`: Python checks of every number and every MJ-12D key sequence. 100 checks, ALL PASS.
- `notes/links_in_watch_order.md`: the timestamped links.
- `notes/transcripts/`: raw transcripts fetched for the arrangement videos.

## Topic order: three candidates compared
Weights are a prediction from the four past papers (Feb 2023, Jan 2024, Dec 2024, Jan 2026). They are not a guarantee.

| Topic | Est. marks if asked | Study min | P(solve in hall) | Safe marks/min |
|---|---|---|---|---|
| Cost function | ~6 | 17 | 0.90 | 0.32 |
| AP sum | ~6 | 15 | 0.85 | 0.34 |
| SYD matrix | ~6 | 20 | 0.80 | 0.24 |
| Consumer's surplus | ~6 | 22 | 0.70 | 0.19 |
| Arrangements (bonus) | ~4 | 14 | 0.75 | 0.21 |

- **A. Paper order (AP → Cost → CS → SYD → Arr):** CS, the hardest type, comes third. If energy dips, SYD, which is easier, is the topic that gets squeezed.
- **B. Safest-first (Cost → AP → SYD → CS → Arr): CHOSEN.** The cost and AP types (pure substitution, short videos) are banked in the first 37 minutes. SYD's key work is one constant-multiplier run. CS comes when confidence is up and gets the longest block (22 min). Arrangements are the bonus, so they are the type that can be cut if time runs out.
- **C. Hardest-first (CS → SYD → Cost → AP → Arr):** fresh brain on CS, but a no-maths student who stalls on integration at 0:05 loses morale and time. Rejected.

AP has the best marks per minute, but Cost goes first: it is the gentlest warm-up after the calculator tests, and its memory-key method gets reused in CS. The gap between the two is 0.02. The hall attempt order matches the study order, so the student never has to choose.

## Calculator decisions (MJ-12D)
- Sequences use only the behaviour given in the brief: left to right, M+/M− after a product, MRC once/twice, and the constant multiplier. A plain number followed by M+ is standard behaviour and is used too.
- **GT is not used.** The brief does not say how GT is cleared. If it isn't cleared, it would also count stray "=" results, so the SYD total is checked with a plain + chain instead.
- A division is only ever placed at the start of a left-to-right chain or on its own line. M+ is never pressed right after a division, because the brief verifies M+ only after a product.
- The trap that exam calculators cause is shown on the page: `30 + 2 × 20 =` gives 640 on the MJ-12D. verify.py checks this.

## Video checks: what happened
- **No built-in browser in this session.** The session runs in a cloud container, no `Claude_Browser` tools were available, and youtube.com is blocked by the container's network policy. YouTube Ask (Gemini) could not be used.
- **Fallback:** timestamped transcripts through the Firecrawl/Fiber transcript provider, run by Sonnet subagents.
- **Auto mode blocked 2 of the 3 checker subagents** (AP + cost videos; CS + depreciation videos). The block was not worked around. So for the AP, cost, CS and depreciation videos, **the plan uses the timestamps from your own earlier transcript read, unchanged, and they were NOT re-verified this session.**
  - Start times are set 2–4 s before your first timestamp.
  - The cost and CS clips run to the video end (5:46 and 7:02), because the end of the solution was not confirmed.
  - AP stops 12 s after the 3:23 answer. SYD stops 17 s after the 12:58 matrix answer.
- **Arrangements (checked by a Sonnet subagent, transcripts read):**
  - Chosen: Cbkm4HLy41M, 8:20–13:10 (500–790 s). It covers vowels together with repeated letters: SISTER, ANIMATION, PREPARATION, CORPORATION. It is English, not Hindi. No verified Hindi video covered it.
  - Optional: DO9dP4vcSE4, 7:35–8:25, total arrangements of CORPORATION = 11!/(2!3!).
  - LZAsw8sGmqU (Hindi): the transcript call failed 3 times, so it is unverified and not used.
  - No checked video solves MATHEMATICS or ACCOUNTANT itself, so the plan's practice sums do that.
- Total watch time: 2:57 + 5:19 + 6:38 + 5:04 + 4:50 + 0:50 = **25:38** (limit 35:00).

## Practice sums
Each topic has two practice sums. P1 is the repeated past-paper question (★). P2 is a fresh variant or the second repeated question. All answers were checked in verify.py.
- Cost P2: C = 800 + 20x + 2x² → AC(10) 120, MC(10) 60, 11th unit 62.
- AP P2: multiples of 5 between 100 and 1000 → 98,450.
- SYD P2: cost 1,10,000, scrap 10,000, 4 years → 40000, 30000, 20000, 10000.
- CS P2: p = 100 − 8x at p = 4 → 576 (a repeated question).
- Arrangements: MATHEMATICS 4,989,600, vowels together 120,960. ACCOUNTANT 226,800, vowels together 7,560.
  - MATHEMATICS vowels together (120,960) is an addition, computed and checked here. It was not in the brief.

## Strict-examiner critique of draft 1, and the fixes
1. *"Key sequences used '…' and 'same with 11' shortcuts, so they are not key by key."* Fixed: every sequence is now written key by key (MATHEMATICS and ACCOUNTANT in full).
2. *"The CS shortcut is not acceptable working."* Fixed: it is labelled "check only", and the full integration lines are given as the answer format.
3. *"MC is the rate, not the cost of the 21st unit."* Fixed: both are shown. MC(20) = 70 and the actual cost = C(21) − C(20) = 71.
4. *"Arrangement answers lose marks without the letter count."* Fixed: the letter-count line is written first in every arrangement answer.
5. *"SYD must be in matrix form."* Fixed: the column-matrix layout is drawn on the page. The depreciable amount is defined as cost − scrap.
6. *"The calculator will be misused on 30 + 2x."* Fixed: "multiply first" is rule 1, warm-up test T1 proves it, and the 640 trap is printed.
7. *"Answers are visible next to the questions."* The brief asks for them directly under the questions, so they stay. The timetable says to cover each answer with a paper strip, and the blind mock (1:38–1:50) tests recall without the sheet.
8. *"No hall strategy."* Fixed: the last-10-minutes box gives the attempt order and the answers that repeat, so the student can recognise a repeated question.

## Privacy
The file contains no student name, college, roll number or business name. Video channel names are left out. The calculator is named only by its model number.

## v2 (21 Dec 2026): rebuilt from the last 3 papers
- SYD in the papers is two machines (45,000 and 30,000). Three easy repeats were added: AP first term (−7), area 19/3, and the chain rule / implicit dy/dx.
- The cost clip was replaced: the old one taught a linear cost. The chain-rule clip 7gKRqoOeyPA was added. Total watch time is 30 min 33 s.
- On the user's request, solutions are written answer-sheet style. Calculator keys appear only in the ⚡ shortcut boxes: AP chains, the SYD constant multiplier, the area chain and the factorial chain.
- The chain rule moved to 3rd place so the plan fits on 4 pages.
- Checks: verify.py (165 PASS) replays every keycap in the HTML on the MJ-12D simulator. pyq_verify.py has 60 PASS.
- Typesetting the answers with KaTeX was started but skipped for time; the answers use plain Unicode math.
