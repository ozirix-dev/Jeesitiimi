---
lang: en
id: patch
slug: focused-fixes
title: "Separate the navigation and calculation fixes"
goal: "Produce two changes that can be reviewed independently."
status: published
check:
  prompt: "Why check the text before conversion?"
  answer: 2
  options:
    - ["Conversion removes the broken link.","The link target belongs to the HTML structure."]
    - ["Conversion updates the form message.","The handler must write the result explicitly."]
    - ["04 and 4e0 can become the same number as 4.","A number loses the original spelling."]
---

## Exercise

First change the link href and heading id to support the original bookmark. Keep the text Trail details. Inspect git diff and commit just this edit.

Then validate the trimmed text before converting it. Require exactly one digit from 1 to 9. On invalid input show Invalid and exit the handler. Allow the last seat. Test and make a second commit with its own message.

```bash
git diff -- expedition.html
git add expedition.html
git commit -m "Restore the route bookmark"
```

## Check your work

Review the two changes with git log -2 --oneline and git show HEAD. Explain how a reviewer could approve just the navigation fix.

<details><summary>Compare with a model answer</summary><p>The link points to #route and the heading id is route. Use /^[1-9]$/.test(raw) to check the spelling. For valid requests count &lt;= 4 determines availability.</p></details>
