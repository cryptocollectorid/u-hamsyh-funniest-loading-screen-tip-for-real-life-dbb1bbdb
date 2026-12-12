# Funniest Loading Screen Tip for Real Life Wins

[![make.fun bounty](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![Rank](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/cryptocollectorid/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/leaderboard)
[![Reward](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/cryptocollectorid/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)

A tiny deterministic program that writes one loading screen tip for surviving everyday adult life to `/output/entry.txt` (falling back to `./output/entry.txt` if `/output` is not writable). No network, no dependencies.

> Tip: Photograph the stove knobs before leaving, or your brain will replay that cutscene at every red light.

That is a single sentence of 18 words (limit: 25). The program asserts the word count and single-sentence shape before writing the tip as UTF-8.

## Run it

```sh
node main.ts
```

Requires Node 22 or newer (TypeScript runs directly, no build step).

## License

MIT
