---
lang: en
id: handover
slug: handover
title: "Hand over a verifiable change"
goal: "Decide when you can resolve a conflict yourself and when the team needs a decision."
status: published
check:
  prompt: "Both branches changed the same departure time. What determines the choice?"
  answer: 2
  options:
    - ["The most recent commit","Commit order does not determine the trip schedule."]
    - ["Always choose main","A branch name does not settle a scheduling dispute."]
    - ["A confirmed requirement and a test for it","Record the reason and verify the outcome against the decision."]
---

## Write a handover

Give the next maintainer three pieces of information. Explain each branch’s intent, show the merged content and describe how to reproduce your checks. Include the real commit ID from your practice repository.

```powershell
git log -1 --oneline
git diff HEAD^1 HEAD -- route.txt
git diff HEAD^2 HEAD -- route.txt
```

## Final task

For the next trip the original time is 10:30. Transport changes it to 11:00 while the guide sets it to 10:45. Gate B stays the same. Neither decision has agreed priority.

Before opening the example, decide whether you can resolve this now. Write one specific question for the organiser. You then hear **the transport time is binding**. Write the accepted line and update the test condition from the previous lesson.

## Assess your work

You can work independently if you can explain both branch differences. You can apply the skill in a new setting if you also identify the missing decision and adapt the test based on the answer. Keep the exercise local. You do not need to submit anything.

<details><summary>Compare with a model answer</summary><p>Ask which departure time is confirmed and who owns the decision. After confirmation, expect start=11:00 | gate=B. Check both the line count and content. Record the transport constraint in your explanation.</p></details>
