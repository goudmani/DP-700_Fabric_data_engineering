# Fabric Prep · DP-700

[Open the study site](https://goudmani.github.io/DP-700_Fabric_data_engineering/) · [Microsoft study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700) · [Official practice assessment](https://aka.ms/DP700-PA)

Independent study material for the October 19, 2026 Microsoft Fabric Data Engineer objectives. All 258 questions are original practice scenarios, not live exam items or Microsoft assessment content.

1. Set your exam date and take the 12-question diagnostic. It samples two items from each of six eight-question drills.
2. Review explanations, the 12 printable reference sheets and the 3 six-question case studies. Use **Practice** to mark topics you missed on the official assessment.
3. Reserve the four non-overlapping mocks for timed sittings. Each has 48 questions, 16 per domain. The timer runs for 100 minutes even if you leave. You can have one unfinished session at a time.
4. Check **History** for domain scores. **Mistakes** uses your latest submitted result for each question. Multi-select is exact-match; incomplete items count as incorrect. These raw scores do not convert to Microsoft's scaled score.

There is no account or backend. Progress lives in this browser's local storage, per site origin. Clearing site data, switching devices or using a different browser will not carry progress over. Use one tab at a time.

## Run and maintain

Open `index.html` directly or run `python3 -m http.server 8317 --bind 127.0.0.1` and visit `http://127.0.0.1:8317/`. No build or third-party dependencies. Run `node test.mjs` to check bank structure, coverage, mock isolation, answer selection, scoring and timing.

The six `bank/` files each register 40 questions. Keys use zero-based indices before display shuffling. Keep question order stable because saved progress uses those IDs. `cases.js` contains shared scenarios and `notes.js` contains the study plan and references.

GitHub Pages source: **Deploy from a branch → gh-pages → / (root)**. After testing changes on `main`, publish the same commit with `git push origin main:gh-pages`.
