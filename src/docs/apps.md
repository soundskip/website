---
title: Which apps support Soundskip?
description: Soundskip is a protocol that podcast players can use. You’d turn on skipping in your player, without switching to a separate listening app.
---

## For listeners

We haven’t verified support in any podcast players yet. Soundskip doesn’t run a public marker service.

## For app developers

The experimental [Rust SDK](https://github.com/soundskip/sdk#quick-start) can mark and locate a break in signed 16-bit mono PCM WAV files at 8 kHz. The example runs locally with synthetic audio, so you don’t need to supply a podcast.

[Experimental v1](/protocol/v1/overview/) also supports exact matching of MP3 frames. Your app handles playback and decides what to do when a marker matches. The SDK doesn’t play or modify the recording.
