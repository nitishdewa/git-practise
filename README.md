# 🌿 Multi-Branch Git Practice

## Branches
- `feature/quote` — random quote
- `feature/color` — color changer
- `feature/counter` — counter
- `feature/dark-mode` — dark theme
- `integration/all-features` — sab merge

## Workflow
```bash
git checkout main && git pull
git checkout -b feature/xxx
# kaam karo
git add . && git commit -m "feat(xxx): add module"
git push -u origin feature/xxx
# GitHub pe PR banao