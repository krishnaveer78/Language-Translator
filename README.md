# Language-Translator

Simple static language translator demo (mock translation).

## Local preview
- Open `index.html` directly in a browser, or run a local server:

```powershell
cd C:\Users\alone\Language-Translator
python -m http.server 8000
# then open http://localhost:8000
```

## Publish to GitHub Pages (steps)
1. Install Git on Windows if needed: https://git-scm.com/download/win
2. Create a repository on GitHub named `Language-Translator` under your account `Krishnaveer78`.
3. From PowerShell in this folder run:

```powershell
cd C:\Users\alone\Language-Translator
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/Krishnaveer78/Language-Translator.git
git branch -M main
git push -u origin main
```

4. On GitHub: open the repository → Settings → Pages → Source: `main` branch `/ (root)` → Save.
5. Wait ~1 minute, then visit:

```
https://krishnaveer78.github.io/Language-Translator/
```

## Notes
- If `git` or `gh` are not installed, install Git first. The `gh` CLI is optional.
- If you prefer, create the repository on GitHub first (web UI) and then connect the remote URL above.

If you want, I can:
- create a `.gitignore` and commit for you (requires `git` installed), or
- guide you step-by-step in the terminal while you run the commands.
