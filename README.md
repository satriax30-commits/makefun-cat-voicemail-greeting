# Funniest Cat Voicemail Greeting

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443.svg)](https://make.fun/competitions/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443/satriax30-commits/makefun-cat-voicemail-greeting/rank.svg)](https://make.fun/competitions/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443/satriax30-commits/makefun-cat-voicemail-greeting/reward.svg)](https://make.fun/competitions/u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443)

A [make.fun](https://make.fun) program/v1 entry for **Funniest Cat Voicemail Greeting**.

`main.ts` (Node 22, standard library only, fully deterministic — a constant
string, no clock, no randomness, no network) writes one voicemail greeting
recorded by Milo the cat to `/output/entry.txt`:

> Hi, you've reached Milo. Napping in the box. It's 4 a.m. Press 1 for tuna, press 2 if the vase I knocked off was yours.

119 characters (limit 120). Cat-first-person voicemail, cat-specific joke
(nap in the box, 4 a.m. tuna demand, vase knocked off the shelf), one named
cat (Milo), one specific number (1 / 2), one concrete time (4 a.m.), twist in
the last clause.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
