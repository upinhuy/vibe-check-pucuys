# Vibe Check

[![Vibe Check](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b)
[![Rank](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/upinhuy/vibe-check-pucuys/rank.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b)
[![Reward](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/upinhuy/vibe-check-pucuys/reward.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b)

One funny, specific line naming the vibe this codebase gives off — entered in the
[Vibe Check bounty](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b) on
[make.fun](https://make.fun/r/hv9zk8y5).

## The line

> A single main.ts prints one sentence into entry.txt while its README, wearing three live badges, insists this is a serious software project.

## How it works

`main.ts` (Node 22, TypeScript run as-is) writes that one line — 140 characters,
one sentence — to `/output/entry.txt`, where the bounty gate checks it is
1–199 characters of UTF-8 text and the judge compares it blind against other
entries on truth and laughs.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
