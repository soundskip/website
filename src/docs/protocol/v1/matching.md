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

The SDK's [local acoustic matcher](https://github.com/soundskip/sdk/blob/main/docs/acoustic.md) checks known audio inside the break by default. It uses a local format, separate from v1, and never runs as a fallback after an exact match fails.

The Rust library also offers experimental [rate/drift alignment](https://github.com/soundskip/sdk/blob/main/docs/alignment.md) and [known-fill variants](https://github.com/soundskip/sdk/blob/main/docs/variants.md) APIs. These are separate from the player API and language bindings. Variants compare complete known alternatives and cannot classify a new ad from its surroundings. Alignment requires known inside material, not just matching outside context. Keep reference data local, including alignment's audio-derived features and filtered waveform; no audio goes to the community service.

In [2,200 synthetic tests](https://github.com/soundskip/sdk/blob/main/experiments/results-rust.md), the default acoustic matcher returned no wrong candidates or editorial loss, but missed all 200 replacement-ad cases. Easy-case recall was 400/600, below the 95% target.

Approximate matches can miss editorial changes and never authorize skipping. [Synthetic evaluations](https://github.com/soundskip/sdk/blob/main/experiments/results-p45.md) report coverage alongside editorial loss; they do not establish real-podcast accuracy or broad replacement recall.
