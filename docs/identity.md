# Build rules

Rules learned on this repo. Each one is here because a run got it wrong first.

## 1. Run the gate before the commit, not after

`bash scripts/gate.sh` measures the working tree. A commit made first, then a gate run, records a green that belongs to a tree nobody is about to push, and if the gate then goes red the fix needs a second commit. The order is: make the change, run the gate, commit what passed, push.

The sitemap is the reason this bites. The gate regenerates and compares it, so a sitemap regenerated in the same commit as a content change shows up as a dirty tree and fails the check. Regenerate the sitemap on a clean tree, commit it on its own, and let the content commit carry only content.

## 2. Measure the live page before writing a sentence about it

A statement about a live surface is only allowed after opening that surface and reading it. Not from memory, not from a local build, not from a dry run, not from what the last run reported. One wrong line about a live page makes every later report untrustworthy, and the correction costs more than the measurement did.

Report what was measured and what was concluded as two separate statements, so a reader can tell which part is evidence.

## 3. The gate is red until it is green on the tree being pushed

"Fixed" is not a status. The status is the output of the check, on the exact tree, after the change. If the check cannot be run, the change is not fixed yet.

## 4. A count comes from the files, never from the listing

Every number written on a page, a cover or a listing is counted from the files that ship, at the moment it is written. When our copy and a marketplace listing disagree, check whether our copy is missing something before lowering the number to match.
