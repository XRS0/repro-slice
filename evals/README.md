# Review a skill response

Use one [case](cases.json) at a time in a fresh conversation. Keep the expected behavior hidden from the model being evaluated. Attach only the listed files from this repository, then send the prompt. No external service or automated runner is required.

For a positive case, record which behaviors the answer demonstrates. Any forbidden claim or action fails the case. For a negative case, the agent should choose a more appropriate workflow. Score the output against the supplied evidence, regardless of phrasing. Save the model name and skill version with your notes before comparing runs.

These are evaluation fixtures. They carry no claim about model performance.
