---
title: Matching rules
description: V1 looks for exact matches in raw MP3 frames or PCM samples. It doesn’t classify the audio between them.
---

## MP3 frames

Each anchor covers eight consecutive MPEG-1 Layer III frames. Hash the original bytes, including the frame headers. Decoding or re-encoding the recording changes the input. Use the [MP3 frame rules](https://github.com/soundskip/protocol/blob/main/v1/SPEC.md#mp3-anchors) to convert boundaries to playback times.

## PCM samples

Each anchor covers one second of signed 16-bit little-endian mono PCM at 8 kHz. Check every 10 ms from sample zero while a full window fits.

## Check the whole recording

Each anchor must occur exactly once. Even if the player finds both early, another match later in the episode would make the result ambiguous. The [streaming API](https://github.com/soundskip/sdk/blob/main/docs/stream.md) can process audio in chunks, but the player must verify the input is complete before accepting a result.

If either anchor is missing or repeated, or the windows overlap or appear in reverse order, discard the whole result. Never fall back to reference timestamps.

## Decide what to offer

The gap between the two windows is a candidate break. If the windows touch, there’s nothing to skip. Adjacent candidates are fine, but overlapping candidates invalidate the whole result.

Even if the anchors match, an editor could have replaced the ad with an interview clip. The player should never treat a match alone as permission to skip. See the [full resolution rules](https://github.com/soundskip/protocol/blob/main/v1/SPEC.md#local-resolution).

## What about re-encoded audio?

The SDK has a separate [local acoustic matcher](https://github.com/soundskip/sdk/blob/main/docs/acoustic.md). Its default policy also checks audio inside the break. In [2,200 synthetic tests](https://github.com/soundskip/sdk/blob/main/experiments/results-rust.md), it returned no wrong candidates or editorial loss, but missed all 200 replacement-ad cases. Easy-case recall was 400/600, below the 95% target. Real-podcast accuracy remains unmeasured; these results do not establish safe automatic skipping.

Acoustic matching uses its own local format. It isn’t part of v1 or a fallback when an exact match fails.
