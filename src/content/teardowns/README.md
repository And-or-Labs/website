# How X grows: the teardown series

One YAML file per issue, served at `/teardowns/<file-name>/`. The schema in `src/content.config.ts` is the format, and its caps are deliberate.

## Making the next issue

1. Run the `rea-growth` skill on the target (full mode). Its `playbook.md` and CSVs are the only source.
2. Copy `vibe.yaml` to `<company>.yaml`, bump `issue`, and fill it from the run:
   - **Why**: category in one line; 1 to 4 background paragraphs (what it sells, to whom, funding and outcome); 2 to 4 stats, each a number, a label and its date or source.
   - **Insights**: 3 to 6 findings. The claim is a finding, not a topic. Body carries the number. `evidence` is `seen` or `inferred`; an inference goes in `inference`. One chart at most per finding, monthly series from the run's traffic CSV.
   - **Recommendations**: 3 to 5 moves for any early-stage founder, never for one company. Each has what the target did (with its number), what you do, the first signal, when, and effort. Paste-ready prompts stay internal.
   - `start`, up to 3 `skip` items, and `method` (sources named here only).
3. Copy rules: no em dashes, no exclamation marks, no number that is not in the run. Say "not seen" when the cause is not visible.
4. `npm run build`, check `/teardowns/<slug>/` at desktop and 390px, then `npm run deploy` from main.
