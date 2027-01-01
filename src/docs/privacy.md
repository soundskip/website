---
title: What leaves your device?
description: Your audio stays on your device. What a server sees depends on whether you’re looking up a marker or sharing one.
---

## Looking up a marker

In v1, your player creates an episode ID from public podcast and episode identifiers. The server sees the ID and connection details such as your IP address. Someone with the same public feed can calculate the same ID, so a lookup can reveal which episode you’re listening to.

A lookup doesn’t require a copy of the recording or a hash of the whole file. Players must never use private feed URLs to generate IDs.

## Checking a match

The server returns markers. Your player checks them against your audio locally. Soundskip doesn’t require the player to report which markers matched or what you skipped.

The Rust SDK can also [cache fingerprints locally](https://github.com/soundskip/sdk/blob/main/docs/cache.md) for its separate acoustic matcher. That cache is off by default.

## Sharing a marker

A marker includes timing information and fingerprints of short sections of the show. A fingerprint is a value that other players can compare. It’s not an audio clip.

Soundskip doesn’t accept public contributions. Private tests are invitation-only and use participants’ own synthetic data. See the [community data policy](https://github.com/soundskip/server/blob/main/docs/community-data.md) for details.

## The app and server you choose

The playback protocol doesn’t set a logging or retention policy. Check the policies of your podcast app and its marker service to see what they keep.
