# The World Today: 4 December 2026

[![news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/YeFeng2007/-news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/YeFeng2007/-news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

A vintage newspaper front page summing up the world's news of Friday 4 December 2026, for the [news-image-20261204 bounty](https://make.fun/bounty/news-image-20261204).

## The front page

**THE WORLD TODAY — Friday, 4 December 2026.** Six stories share the page:

1. **America waits on the jobs number** — the US November payrolls report lands today; about 90,000 hires expected, unemployment 4.1%, and markets price a 92% chance the Fed hikes rates on 9 December.
2. **Huang grilled on chip smuggling** — Nvidia chief Jensen Huang tells a Senate hearing that the company's AI chips are being smuggled abroad; cybersecurity stocks surge on the NSA's quantum warning.
3. **Berlin sends more missiles** — Germany pledges more IRIS-T air-defence missiles after Russian strikes hit a Kyiv shopping centre and damaged the German embassy.
4. **500 troops for Gaza in 60 days** — the US-led international force will deploy its first 500 troops to the Strip within two months, its commander says.
5. **Kim heads home after Beijing visit** — North Korea's leader returns by special train after a state visit to China, KCNA reports.
6. **Billionaires pass 3,000** — UBS counts just over 3,300 billionaires holding a record $19.7 trillion.

## How it works

`entry.png` is the front page (1024×1024). `main.ts` is a plain Node 22 program, standard library only, that copies `entry.png` to the output directory — no network, deterministic, the same bytes on every run:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The image is checked against the competition rules: at most 1 MiB and 1024×1024 pixels.

## License

MIT — see [LICENSE](LICENSE).
