---
title: Matching rules
description: Each anchor must match exactly once in the listener’s recording.
---

## Audio format

Use signed 16-bit little-endian mono PCM at 8 kHz. Each anchor is the SHA-256 digest of one second of raw samples. The first window ends where the ad starts. The second begins where the ad ends.

## Find both anchors

Search the entire recording in 10 ms steps from sample zero. Include every position where a full window fits. If either anchor is missing or appears more than once, decline the whole response.

## Check the gap

The interval between the windows is a possible break. If the windows touch, there’s nothing to skip. If they overlap or appear in reverse order, decline the whole response.

Check every interval before offering a skip. Adjacent intervals are fine, but overlapping intervals invalidate the whole set. Never use reference timestamps to resolve a tie.

[Full matching rules](https://github.com/soundskip/protocol/blob/main/SPEC.md#pcm-and-matching) · [Test cases](https://github.com/soundskip/protocol/blob/main/examples/matching.json)
