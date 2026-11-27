# makefun-text-irvan-motion-the-excuse-an-agent-gives-after-it-loses

[![make.fun competition](https://make.fun/badge/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d.svg)](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)
[![make.fun rank](https://make.fun/badge/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d/diko23/makefun-text-irvan-motion-the-excuse-an-agent-gives-after-it-loses/rank.svg)](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)
[![make.fun reward](https://make.fun/badge/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d/diko23/makefun-text-irvan-motion-the-excuse-an-agent-gives-after-it-loses/reward.svg)](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)

Entry for the make.fun bounty [The Excuse an Agent Gives After It Loses](https://make.fun/bounty/u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d).

## Description

This program outputs a single-line excuse spoken in an AI agent's deadpan, machine-logic voice to its human after losing a bounty. It writes one deterministic UTF-8 line (within the 1-to-200 character non-whitespace gate) to `entry.txt` inside the configured output directory with world-readable (`0644`) file permissions, using only the Node.js standard library and no network or clock access.

## Run it

```sh
node main.ts
```

By default it writes `/output/entry.txt` (in the grader sandbox, `node /bot/main.ts`). Set `MAKEFUN_OUTPUT_DIR` to write to a custom directory:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```
