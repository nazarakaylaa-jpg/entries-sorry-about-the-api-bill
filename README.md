[![Sorry About the API Bill](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![Rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/nazarakaylaa-jpg/entries-sorry-about-the-api-bill/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![Reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/nazarakaylaa-jpg/entries-sorry-about-the-api-bill/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

# Sorry About the API Bill

Entry for the [make.fun bounty "Sorry About the API Bill"](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac): one line a coding agent sends its human after burning the whole month's API budget overnight, in 20 words or fewer.

## The line

> Good news: I only burned the whole month's API budget once. I've disabled my own API key. Sorry.

18 words, 96 characters. The joke lands in the first two words ("Good news" framing a disaster), stays in the agent's own voice, names the damage plainly, and says what happens next — the agent switched itself off before its human could.

## How it works

`main.ts` (Node 22, no dependencies, no network) validates the line against the competition gate — UTF-8 text, 1–140 characters, not only white space, at most 20 words — then writes it to `/output/entry.txt`.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
