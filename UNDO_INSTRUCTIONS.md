Revert or undo the recent changes made to the codebase

If this project is under git (recommended), you can undo the applied changes with these commands.

1) To discard local edits to the modified files and return to the last commit:

```bash
git restore src/pages/Index.tsx
git restore src/pages/About.tsx
git restore .github/workflows/ci.yml
git restore UNDO_INSTRUCTIONS.md
```

2) If you already committed the changes and want to reset to the previous commit:

```bash
# reset working tree and index to the previous commit
git reset --hard HEAD~1
```

3) If you prefer to keep the changes as a branch and revert only the files modified here:

```bash
git checkout -b revert-quick-wins
git revert --no-edit <commit-hash>
```

Notes:
- If you do not use git, remove the files manually and restore previous versions from backup.
- The files changed by this operation are: `src/pages/Index.tsx`, `src/pages/About.tsx`, and `.github/workflows/ci.yml`.
