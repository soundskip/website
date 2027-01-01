---
title: Which apps support Soundskip?
description: Soundskip is available for developers to try. We haven’t verified support in any listening apps yet.
---

## For listeners

There’s no separate Soundskip listening app to install, and we haven’t verified native support in any listening apps yet. A podcast player needs to add support before it can offer skips. Soundskip doesn’t run a public marker service.

You can build and manage the self-hosted [RSS proxy prototype](https://github.com/soundskip/proxy/blob/main/README.md) from the command line. The proxy software uses the [AGPL-3.0-only license](https://github.com/soundskip/proxy/blob/main/LICENSE). Follow its [deployment instructions](https://github.com/soundskip/proxy/blob/main/docs/deploy.md) before connecting another device. It serves original audio by default. Keep your original subscription until you've checked playback. Podcast-app compatibility is unverified.

For builds that include [local browser administration](https://github.com/soundskip/proxy/blob/main/docs/web.md), opt in with the separate native command `soundskip-proxy web --config PATH`; check `soundskip-proxy --help` first. Open the private startup link on the same computer. Its token grants administrator access: keep the link and terminal output out of logs, screenshots, and shared messages. The editor is loopback-only; `serve` and Docker remain headless RSS delivery. Do not expose the editor through Docker port forwarding, a tunnel, or a reverse proxy.

The browser editor handles one cut at a time. Select an interval manually, listen through its join preview, then approve that exact cut locally for that download. Existing multi-cut edits are restore-only in the browser. [Supported formats and approval clocks](https://github.com/soundskip/proxy/blob/main/docs/audio.md) are limited; MP3 editing requires separate opt-in and is lossy. A local match or community evidence never authorizes a skip, and Soundskip cannot identify ads you haven't marked.

## For app developers

The [Rust SDK](https://github.com/soundskip/sdk) and its language bindings are public source code you can build and try locally. Community contributions remain an [invitation-only synthetic pilot](/privacy/#sharing-a-marker).

The Rust example compares exact and acoustic matching on generated audio. With stable Rust and Cargo installed, run this from the SDK checkout:

```sh
cargo run --locked --features player --example player_local
```

Both matchers should locate the break from 4 to 8 seconds. The example runs offline. You don’t need a server or a podcast recording.

## Connect a player

The [player API](https://github.com/soundskip/sdk/blob/main/docs/player.md) can request [v1 annotations](/protocol/v1/overview/) and check them against a local file. Supply your own network transport or enable the optional `http` feature for native HTTPS.

The SDK can [decode supported WAV, MP3, AAC and M4A files](https://github.com/soundskip/sdk/blob/main/docs/media.md). Decoding support doesn’t guarantee a match. Honor the result’s time base: raw MP3 frame times and decoded sample times can differ. Verify the whole recording is complete before accepting a result. Your app keeps its original feed and audio and controls playback; a candidate interval never authorizes an automatic skip.

[Local acoustic profiles](https://github.com/soundskip/sdk/blob/main/docs/player.md#re-encoded-audio-with-a-local-acoustic-profile) are a separate, explicit option for re-encoded audio. They are not public v1 annotations or a fallback after a failed exact match. Keep their source evidence trusted and local; by default, unknown or changed audio inside the break yields no interval.

For offline review, the self-hosted proxy's [alternate-fill command](https://github.com/soundskip/proxy/blob/main/docs/alternates.md) compares a new local recording with manually approved complete known fills. It makes no network requests and returns review-only suggestions, without editing audio or approving a skip. It cannot identify ads you haven’t marked. Keep its manifest and recordings private; this is a command-line tool, not a player integration.

## Other languages

Experimental bindings are available in the SDK checkout, with runnable consumer examples:

- [Swift and Kotlin](https://github.com/soundskip/sdk/tree/main/bindings/mobile) match local files, including an explicit local acoustic option. The caller fetches annotations. [Automated checks](https://github.com/soundskip/sdk/actions/runs/53161217045) built an iOS framework and an Android arm64 library. Test the integration in your app on a device.
- [TypeScript and JavaScript via WebAssembly](https://github.com/soundskip/sdk/tree/main/bindings/web) support exact PCM and MP3 matching and opt-in local acoustic PCM matching. The host supplies decoded and resampled PCM where needed.
- [C](https://github.com/soundskip/sdk/tree/main/bindings/native) and [Dart](https://github.com/soundskip/sdk/tree/main/bindings/dart) support exact PCM and MP3 buffer matching, without networking or file decoding.

These are developer tools, not podcast apps. Each host app supplies annotations and local audio, checks the result’s clock, and decides what to offer the listener.
