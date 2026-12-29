# Kiran Portfolio — local-first

Editable static HTML + CSS + vanilla JavaScript + JSON. No ChatGPT, API key, subscription, external CDN, npm package, framework or server deployment needed.

## Local preview
1. Open this folder in VS Code.
2. In its terminal run `npm.cmd start` (or double-click `Start_Portfolio.cmd`).
3. Visit http://127.0.0.1:4173 in Edge or Chrome.
4. Ctrl+C in terminal to stop. `npm.cmd test` verifies source and profile data.
5. If port 4173 is busy, use PowerShell: `$env:PORT=4174; node server.cjs`.

## Edit without AI
- All profile copy, metrics, skills, project cards and links: `data/profile.json` (valid JSON, use quotes and commas).
- Put your approved portrait in `assets/profile-hd.jpg` and set `portrait` and `portraitAlt` in JSON. Use high-quality portrait around 480×560 or larger; site crops to fit.
- Design: `styles.css`. Page layout: `index.html`. Behavior: `app.js`.
- Add another project object to the `projects` array, retaining title, type, description, tags, architecture, details, repo and optional demo fields. Verify links.
- Do not place employer datasets, tokens, private resume, phone, CTC, address or sensitive documents in this public-ready folder.

## GitHub Pages (only after reviewing and approving publication)
The reviewed portfolio has been published with Kiran's approval to the dedicated public repository [tricodingdaily-git/kiran-portfolio](https://github.com/tricodingdaily-git/kiran-portfolio). The local `main` branch tracks `origin/main`. Review private career-history notes before changing career-history details; they must never be uploaded. The commands below are useful for recovery or a fresh setup, not required again for the active repository.

```powershell
git status
npm.cmd test
git add index.html styles.css app.js data/profile.json assets/mark.svg assets/portrait-placeholder.svg assets/profile-hd.jpg assets/databricks-genai-badge.png package.json server.cjs tests/ Start_Portfolio.cmd README.md .gitignore .nojekyll .github/workflows/validate.yml
git diff --cached --stat
git diff --cached --name-only
git commit -m "Create personal portfolio"
git branch -M main
git remote add origin https://github.com/tricodingdaily-git/kiran-portfolio.git
git push -u origin main
```
For a fresh repository only, create the remote on GitHub first (do not initialize with extra files). In GitHub Settings → Pages → Deploy from a branch: select `main` and `/(root)`. Expected address after successful deployment is `https://tricodingdaily-git.github.io/kiran-portfolio/`. Verify actual live link before adding to resume or LinkedIn. Relative paths support this subpath automatically. The live site is [https://tricodingdaily-git.github.io/kiran-portfolio/](https://tricodingdaily-git.github.io/kiran-portfolio/). GitHub Pages is enabled on `main` from root; GitHub Actions validation succeeded. The public profile links to the site.
Do not publish private review notes, personally identifying contact details, or full private resume. A separate user-approved public resume PDF can be added later.
## Preview verification — 29 Dec 2026

- Eight automated tests pass: profile schema/assets, repository-link format, JS parsing, and basic privacy/dependency/accessibility checks.
- HTTP loopback verification: index, CSS, JS, JSON, portrait return 200; private review notes and .git/config return 404. Server binds only 127.0.0.1.
- Browser review: desktop hero visually inspected; Explore link navigated to projects; first project architecture expanded. 390×844 mobile viewport visually inspected, no obvious overflow; viewport restored and preview left open.
- All three GitHub repository pages were publicly available in a web check. Streamlit demo availability remains unverified; the card is labelled accordingly.
- User-approved HD portrait is active (1001x1325, original 329535 bytes). Old thumbnail is excluded from Git and updated ZIP archives.
- First release is published with only the reviewed source files. Separate private review notes remain local and excluded from the repository.

- Certification details in data/profile.json include the verified Databricks issuer, dates, public credential ID and official Show credential link. Actual issuer badge asset: assets/databricks-genai-badge.png, retrieved directly from the public verified credential Badge tab (570x792 PNG). Its original asset source is https://templates.images.credential.net/17613129875092573230567689119660.png . The verification page shows issued Aug 31, 2026 and expires Aug 31, 2028.

## Maintenance and recovery (no subscription required)

Install Node.js 24 LTS (or Node 18+) and Git for Windows if not already installed. VS Code is optional but convenient. There are no paid services, API keys or npm dependencies. All content is local and works without ChatGPT.

### Every routine update

1. Open the portfolio folder. Before changing files, copy the dated source ZIP to a safe backup location or make a new dated copy. Do not overwrite your only backup.
2. Edit data/profile.json in VS Code. Add a project by duplicating a complete object in projects; change title, type, description, tags, architecture, details and repo. For a live demo, include both demo and demoLabel. Use public HTTPS links only. Keep certificate information truthful and update the public credential link if renewed.
3. Save. Run npm.cmd test, then npm.cmd start (or Start_Portfolio.cmd). Open http://127.0.0.1:4173, refresh and test nav, project links/architecture, portrait, certification link and mobile width. Fix any failure before committing.
4. When publication has been separately approved and origin is configured, check git status and git diff. Stage only intended public files, inspect git diff --cached --name-only, then commit with a meaningful message and git push. Never add private notes, employer data, financial information, private resume or secrets. No automatic upload by this local app. For future CLI pushes, the first authenticated `git push` may ask you to sign in through Git Credential Manager; select the correct GitHub account and review permissions. Do not paste any personal access token into source files or chat.

### Preview or data error

- Command not recognized: open a fresh terminal and run node --version and git --version. Install official Node.js and Git for Windows if absent. In PowerShell use npm.cmd, not npm, if script policy blocks npm.ps1. Do not weaken Windows execution policy.
- Port 4173 busy: use the existing preview if it is the correct portfolio. Otherwise choose an unused port using PowerShell: $env:PORT=4174; node server.cjs. Open http://127.0.0.1:4174. After closing that terminal, the override is gone. Stop only your own server with Ctrl+C, never kill an unrelated process.
- Blank page/JSON invalid: run npm.cmd test. VS Code's Problems view usually shows invalid JSON. Check missing commas, quotation marks, trailing commas and duplicated structures. Restore last known-good data/profile.json from a dated ZIP if needed.
- Missing image: check data/profile.json portrait exactly matches a real file in assets (including case on GitHub). Use only the approved public JPEG/PNG/WebP, not a private document or old image. npm.cmd test catches missing and invalid paths. Refresh browser after correcting.
- For a server source change, stop the old local process in its terminal and launch npm.cmd start again. Editing HTML/CSS/JSON does not require a server restart.

### Git and CI errors (after approval)

- If no remote: git remote -v shows it. Create the intended repository only after approval, then use the setup commands above. Do not put another project's remote URL here.
- Push rejected or conflict: run git status, then git fetch origin. Compare git log --oneline --all --graph -15 and inspect git diff. If the remote has legitimate changes, merge with git merge origin/main, resolve conflicts carefully in VS Code, run npm.cmd test and commit the resolved merge. If you cannot determine which changes to keep, use git merge --abort and keep the local backup; ask for review. Never force-push or delete a branch/file to silence a conflict.
- CI: the included .github/workflows/validate.yml runs npm test on each push/pull request using Node.js 24, with read-only repository permissions. It checks data, links, assets, code, and private-path exclusions; it does not deploy. View the Actions tab, open a failed run and read the failed step. Fix locally, retest, commit and push; don't bypass the checks.
- Pages failure: inspect Settings > Pages (source main, root after approval), then Actions > Pages build and deployment. Check that main contains index.html and data/profile.json at the repository root, and filenames match in case. Fix and push an ordinary commit, then re-open the actual deployed URL and check for 404s or layout differences. Branch-based Pages can publish automatically on later pushes once the initial publication is enabled: every public push must be deliberately reviewed first. Test-only CI does not control Pages deployment.
- Safe rollback after a bad committed change: inspect git log --oneline, identify ONLY the bad commit, run git revert <commit-sha> (creates a new reverting commit), then npm.cmd test, preview, and push the rollback if approved. Do not use force push, destructive reset, branch deletion or remove history.
- Restore from ZIP: extract the private source ZIP into a new empty folder (not on top of the active repo). Open there, run npm.cmd test and npm.cmd start; compare to the current project and manually copy only known-good files as needed. ZIP archives intentionally exclude .git, private review notes, old portrait and logs. Keep the original project intact. Never publish a private ZIP itself.

### Release checklist

- [ ] npm.cmd test passes all checks.
- [ ] Portrait and certification accurate; public project links checked.
- [ ] Desktop/mobile preview reviewed.
- [ ] git diff --cached --name-only shows only approved public source.
- [ ] User approves public repository and Pages publication before any first push.
- [ ] After approved deployment, verify working Pages URL; only then update resume/LinkedIn.

- Official badge rendered visually on desktop and 390x844 mobile; exact issuer link, date range, credential ID, responsive menu navigation and expanded first project architecture verified. Viewport restored after review. The existing preview serves the 44244-byte official PNG with HTTP 200.
