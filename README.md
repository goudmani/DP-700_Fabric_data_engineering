# Fabric Prep · DP-700

[Open the study site](https://goudmani.github.io/DP-700_Fabric_data_engineering/) · [Microsoft study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700) · [Official practice assessment](https://aka.ms/DP700-PA)

Independent study material for the October 19, 2026 Microsoft Fabric Data Engineer objectives. All 258 questions are original practice scenarios, not live exam items or Microsoft assessment content.

1. Set your exam date and take the 12-question diagnostic. It samples two items from each of six eight-question drills.
2. If KQL is new, open **Learn KQL** first. If pipeline activities are new, open **Pipelines**. Then review explanations, the 12 printable reference sheets and the 3 six-question case studies. Use **Practice** to mark topics you missed on the official assessment.
3. Reserve the four non-overlapping mocks for timed sittings. Each has 48 questions, 16 per domain. The timer runs for 100 minutes even if you leave. You can have one unfinished session at a time.
4. Check **History** for domain scores. **Mistakes** uses your latest submitted result for each question. Multi-select is exact-match; incomplete items count as incorrect. These raw scores do not convert to Microsoft's scaled score.
5. Open **Get AI review** after a quiz, or **Progress report** from History. The local report scores the work first. An optional Groq review with `openai/gpt-oss-120b` explains a sample of decisions and suggests a 30-minute revision. Preview the data, then enter a Groq API key only for that request. The key is not saved. The generated report is saved in this browser. AI feedback can be wrong; the local answer key remains authoritative. Groq usage limits and charges apply to your account.

There is no account or backend. Quizzes never require a key. Progress lives in this browser's local storage, per site origin. Only an explicit AI review sends topic totals and selected question evidence to Groq. Clearing site data, switching devices or using a different browser will not carry progress over. Use one tab at a time.

## Run and maintain

Open `index.html` directly or run `python3 -m http.server 8317 --bind 127.0.0.1` and visit `http://127.0.0.1:8317/`. No build or third-party dependencies. Run `node test.mjs` to check bank structure, coverage, mock isolation, answer selection, scoring and timing.

The six `bank/` files each register 40 questions. Keys use zero-based indices before display shuffling. Keep question order stable because saved progress uses those IDs. `cases.js` contains shared scenarios and `notes.js` contains the study plan and references.

GitHub Pages source: **Deploy from a branch → gh-pages → / (root)**. After testing changes on `main`, publish the same commit with `git push origin main:gh-pages`.
