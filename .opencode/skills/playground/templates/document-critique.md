# Document Critique Template

Use this template for reviewing proposals, solution designs, executive summaries, statements of work, technical documents, slide narratives, meeting summaries, or any text where feedback needs to be triaged visually.

## Inputs to gather or infer

- Source document path or pasted content.
- Review objective: clarity, persuasiveness, technical accuracy, executive tone, risks, completeness, commercial alignment, grammar, etc.
- Audience: client executive, technical evaluator, PM, internal reviewer, legal/procurement.
- Desired output: accepted edits, review brief, rewrite prompt, risk list, or action plan.

If the document exists in the vault/repo, read the relevant sections. If it is long, summarize sections and build the playground around the highest-value critique points.

## Control groups

Include controls such as:

- Review lens: executive clarity, technical depth, commercial strength, risk reduction, concision.
- Strictness: light, balanced, rigorous.
- Tone target: formal, consultative, direct, diplomatic, sales-oriented.
- Audience emphasis: C-level, technical, procurement, delivery team.
- Suggestion category filters: clarity, structure, evidence, assumptions, risks, wording, missing content.
- Action mode: rewrite, comment, ask question, flag risk.
- Output mode: concise prompt, detailed instruction, checklist, email-ready summary.

## Preview requirements

The preview should show:

- document section list or excerpt cards
- critique cards with category, severity, and recommendation
- approve/reject/comment controls for each suggestion
- an accepted changes summary

Store suggestion decisions in the main state object, for example `state.suggestions[id].decision`.

Do not modify the source document directly from the playground. The playground generates an instruction or review packet that the user can copy back into OpenCode.

## Preset examples

Create presets that fit the review context. Typical options:

- Executive Polish: clarity, brevity, business impact, confident tone.
- Technical Red Team: assumptions, gaps, architecture risks, validation needs.
- Proposal Strengthener: value proposition, differentiation, outcomes, next steps.
- Procurement Safe: scope boundaries, deliverables, acceptance criteria, dependencies.
- Concision Pass: remove repetition, shorten paragraphs, simplify phrasing.

## Prompt output style

The output should summarize accepted recommendations and requested changes. Example shape:

```text
Revise the proposal using the accepted critique items: sharpen the executive summary around business outcomes, add a short assumptions section before the architecture, make delivery dependencies explicit, and soften overconfident claims about timeline certainty. Keep a consultative executive tone, preserve the current structure, and add unresolved questions for the client where technical inputs are still missing.
```

If the user rejects a suggestion, do not include it in the generated prompt. If the user adds comments, include them as constraints.

## Implementation hints

- Use generated suggestion IDs that remain stable across renders.
- Keep approved/rejected/comment state separate from suggestion text.
- Use compact cards with severity badges.
- Include `Approve all visible`, `Reset decisions`, and copy buttons where useful.
- If source text is sensitive, keep everything local in the HTML file and avoid external calls or remote assets.
