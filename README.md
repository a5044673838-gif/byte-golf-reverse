# byte-golf-reverse
[![make.fun · u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9.svg)](https://make.fun/c/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/a5044673838-gif/byte-golf-reverse/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/a5044673838-gif/byte-golf-reverse/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)

Reverses every line by Unicode code points, working purely on UTF-8 bytes: each line's bytes are reversed in place, then every multi-byte sequence (a run of continuation bytes plus its lead byte) is flipped back. That yields exact code-point reversal for astral characters, combining marks, and BOM alike, in linear time with one output buffer.

Competition: https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9

## Run it

Put one `<id>.in` file in `/input` (or `./input` locally), then `node main.ts` writes `/output/<id>.out` (or `./output/<id>.out`).
