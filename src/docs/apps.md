---
title: Which apps support Soundskip?
description: Soundskip is available for developers to try. We haven’t verified support in any listening apps yet.
---

## For listeners

There’s no separate Soundskip app to install. A podcast player needs to add support before it can offer skips. Soundskip doesn’t run a public marker service.

## For app developers

The [Rust SDK](https://github.com/soundskip/sdk) includes a local example that compares exact and acoustic matching on generated audio. With stable Rust and Cargo installed, run this from the SDK checkout:

```sh
cargo run --locked --features player --example player_local
```

Both matchers should locate the break from 4 to 8 seconds. The example runs offline. You don’t need a server or a podcast recording.

## Connect a player

The [player API](https://github.com/soundskip/sdk/blob/main/docs/player.md) can request [v1 annotations](/protocol/v1/overview/) and check them against a local file. Supply your own network transport or enable the optional `http` feature for native HTTPS.

The SDK can [decode supported WAV, MP3, AAC and M4A files](https://github.com/soundskip/sdk/blob/main/docs/media.md). Decoding support doesn’t guarantee a match. Honor the result’s time base: raw MP3 frame times and decoded sample times can differ. Your app controls playback.

## Other languages

Work on [Swift, Kotlin, WebAssembly, C and Dart bindings](https://github.com/soundskip/sdk/pull/10) is underway. These are developer tools, not podcast apps. Each host app supplies its own annotations and decides what to do with a match.
