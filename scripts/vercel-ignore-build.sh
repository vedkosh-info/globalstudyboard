#!/usr/bin/env bash
# Vercel "Ignored Build Step" (vercel.json `ignoreCommand`).
# Exit 0 = SKIP the build, exit 1 = BUILD.
#
# Skip ONLY when there are changes since the last deployed commit and every
# changed file is documentation: *.md anywhere, or anything under docs/ or
# .claude/ (no build step reads these). Build in every other case, including
# any doubt: no previous SHA, the SHA is not in Vercel's shallow clone, git
# fails, or nothing changed at all (a redeploy of the same commit, e.g. to pick
# up an environment-variable change, must still build).

prev="${VERCEL_GIT_PREVIOUS_SHA:-}"

if [ -z "$prev" ]; then
  echo "Build: no previous deployment SHA."
  exit 1
fi

if ! git cat-file -e "${prev}^{commit}" 2>/dev/null; then
  echo "Build: previous SHA ${prev} is not in this clone."
  exit 1
fi

if ! changed="$(git diff --name-only "$prev" HEAD)"; then
  echo "Build: git diff failed."
  exit 1
fi

if [ -z "$changed" ]; then
  echo "Build: no file changes since ${prev} (redeploy)."
  exit 1
fi

while IFS= read -r file; do
  case "$file" in
    *.md | docs/* | .claude/*) ;;
    *)
      echo "Build: ${file} is not documentation."
      exit 1
      ;;
  esac
done <<< "$changed"

echo "Skip: only documentation changed since ${prev}."
exit 0
