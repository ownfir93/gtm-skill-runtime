# GTM Skill Runtime — reference example

A compact model-agnostic skill pipeline demonstrating how business-context validation, model invocation, output QA and review can remain separate.

```mermaid
flowchart LR
    A[Structured input] --> B[Required context gate]
    B --> C[Model adapter]
    C --> D[Evidence and output checks]
    D --> E[Reviewable artifact]
```

The sample next-email skill uses a deterministic local model adapter. A real model can implement the same `generate({instructions, context})` contract.

## Run

Node 22+, no API keys or installation required.

```sh
npm test
npm run demo
```

The tests cover missing context, evidence mismatch, successful draft construction and model failure. This is an independently written educational example inspired by the GTMJosh skill-lab concept, not the actual site's implementation. QA is structural: evidence-string equality is not fact verification, and passing QA does not authorize sending. Human review remains mandatory. No provider connection or production deployment is included.


Built as part of [Josh Buchanan's GTM engineering portfolio](https://gtmjosh.com). See the [CRM AI Context Layer](https://github.com/ownfir93/northwind-sdr-workflow) for a larger end-to-end example.
