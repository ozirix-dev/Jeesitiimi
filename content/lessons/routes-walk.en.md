---
lang: en
id: routes-walk
slug: follow-paths
title: "Stop a loop and retain the path"
goal: "Give a readable trace for each starting point."
status: published
check:
  prompt: "Why create a separate visited set for each start?"
  answer: 2
  options:
    - ["This creates missing pages.","The checker never creates a page."]
    - ["The status would otherwise change.","The stored status is unchanged by traversal."]
    - ["A shared destination need not repeat within one path.","A cycle requires repetition during the same walk."]
---

## Exercise

Implement trace at TODO 3. Start the trail with the initial path and use a separate Set for each call. While the current path has a rule, check whether you have seen it already. If so return LOOP and the trail. Otherwise mark it visited, follow the rule and append the destination.

When there is no further rule, check whether the page exists first. An absent destination gives MISSING. A live page gives CHAIN when the trail contains more than two paths, otherwise OK.

```text
/loop -> /back -> /loop
/lake -> /stop -> /trails/lake
```

## Check your work

Return an object with state and trail. Inspect /loop, /lake, /lost and the existing root /. Try a self-redirect too.

<details><summary>Compare with a model answer</summary><p>/loop → /back → /loop is a cycle. /lake → /stop → /trails/lake works but should be shortened here. Independent routes can share destinations without forming a loop.</p></details>
