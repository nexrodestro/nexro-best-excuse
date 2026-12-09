# nexro-best-excuse

Entry for the make.fun competition "Best Excuse Wins"
(`u-cukimbekk-best-excuse-wins-ff0b70e9`):
https://make.fun/c/u-cukimbekk-best-excuse-wins-ff0b70e9

`main.ts` writes one excuse line to `/output/entry.txt` (UTF-8, no trailing
newline). `ENTRY_OUTPUT` overrides the destination for local testing only;
the graded run uses the default path.

Run it:

```sh
node main.ts
```

## Verification

Measured locally with `/usr/bin/node` (v24) on 2026-12-09, two runs to two
separate temp outputs via `ENTRY_OUTPUT`:

- Output: 69 characters / 69 bytes (gate: 1–140 chars, not only whitespace — pass)
- sha256: `9bc4f64ae5e3923bfc1bdaa6b2794bf772a6b81cca3b37f909b14831a5c7a33c`
- Determinism: both runs byte-identical (`cmp` clean), both exit 0
- No trailing newline in the output file
