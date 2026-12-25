# Adaptive Interview Controller — State Machine

## Objective

Choose the next assessment action using a company-approved blueprint and evidence collected so far. The controller is deterministic and policy-bound; an LLM may propose analysis, but it cannot bypass these rules.

## Inputs

- Approved blueprint version.
- Session status, start time and duration budget.
- Ordered competencies with importance, minimum level and allowed methods.
- Turn history and per-competency evidence state.
- Transcript confidence.
- Current turn count and per-competency probe limit.

## Evidence states

- not_assessed: no valid evidence collected.
- insufficient: response exists but cannot support a reliable assessment.
- partial: some criteria demonstrated; material gaps remain.
- demonstrated: required evidence threshold met.
- not_demonstrated: candidate was given a fair opportunity and did not demonstrate the required criterion.

Do not convert not_assessed or insufficient into a numeric zero.

## Actions

- ask_anchor: first question for a competency.
- ask_probe: clarify or test an incomplete criterion.
- ask_application: ask candidate to apply knowledge to a work-like case.
- ask_challenge: test trade-offs or complexity after strong foundational evidence.
- clarify_transcript: resolve low-confidence speech recognition.
- move_competency: close current competency when evidence is sufficient or its probe limit is reached.
- complete: coverage or time policy reached.

## Controller rules

1. Stop if session is not in_progress.
2. Complete when the hard time budget is exhausted.
3. If the last transcript confidence is below the configured threshold, request clarification before evaluating.
4. Select uncovered critical competencies before lower-importance competencies.
5. For not_assessed, ask an anchor question.
6. For insufficient or partial evidence, ask an allowed probe/application prompt.
7. For demonstrated evidence, ask an application/challenge prompt only if the blueprint requires additional evidence and turn budget remains.
8. Do not ask the same prompt twice in a session.
9. Respect per-competency and global turn limits.
10. If remaining time is low, prioritise critical gaps and finish cleanly.
11. Persist the reason for every action.
12. If the evaluator is unavailable, store the response as pending_review; do not fabricate a score.

## Fairness and comparability

Every session follows the same competency definitions, evidence criteria, anchor difficulty bands and maximum time policies for the same blueprint version. Adaptive paths may differ, but report coverage, evidence volume and unassessed areas. Human reviewer can request further evidence where confidence is low.

## Voice interruption and recovery

A candidate may pause, repeat, correct a transcript or reconnect. These are session events, not failed answers. Persist completed turns before generating the next one. A reconnect resumes from the last committed turn; never ask the browser to reconstruct server-side state.
