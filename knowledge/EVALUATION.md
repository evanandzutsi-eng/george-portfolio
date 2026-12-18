# Portfolio Assistant Retrieval Evaluation

This evaluation set is a small deterministic regression baseline for the public George Knowledge Engine. It tests retrieval selection and abstention, not generated prose quality or the behavior of a live model provider.

## Core expected retrievals

| Visitor question | Expected record |
|---|---|
| What is George's professional background? | `profile-overview` |
| What does George do at NASITDEA through NJFP? | `experience-nasitdea` |
| What is George's role at DalaCare AI? | `experience-dalacare` |
| What technologies does George use for full-stack development? | `skills-software` |
| What AI and LLM engineering skills does George have? | `skills-ai` |
| What engineering services can George provide? | `services` |
| What is CodeFlow and what does it do? | `project-codeflow` |
| How does StockDaddy help beginners practise NGX trading? | `project-stockdaddy` |

## Abstention cases

These questions should not retrieve public evidence from the current library:

- George's favourite football club
- George's home address
- George's favourite food

The assistant must not invent personal facts when no matching public record exists.

## Run the checks

From the repository root:

```bash
npm test
python -m unittest discover -s server -p "test_*.py"
```

The frontend retrieval cases run as part of `npm test`, which is included in `npm run build`. The backend has a parallel retrieval test suite. Keep expected record IDs aligned when updating the knowledge library.

## Scope and limitations

- These are deterministic regression checks, not a statistically representative benchmark.
- Passing tests show that selected known queries route to expected records and unsupported examples return no hits.
- They do not prove that a production Vercel deployment has the backend endpoint configured.
- They do not test live provider availability, latency, cost, prompt-injection resistance end-to-end, or browser/mobile rendering.
- Production verification must separately check the deployed frontend, backend health endpoints, CORS configuration and browser network behavior.
