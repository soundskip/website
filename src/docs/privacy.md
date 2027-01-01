---
title: What leaves your device?
description: Your audio stays on your device. What a server sees depends on whether you’re looking up a marker or sharing one.
---

## Looking up a marker

Your player asks a server for markers using an episode ID. The server sees that ID and may be able to tell which episode you’re listening to. Like other web services, it can also see connection details such as your IP address.

## Checking a match

The server returns markers. Your player checks them against your audio locally. Soundskip doesn’t require the player to report which markers matched or what you skipped.

## Sharing a marker

A marker includes timing information and fingerprints of short sections of the show. A fingerprint is a value that other players can compare. It’s not an audio clip.

Soundskip doesn’t accept public contributions. Private tests are invitation-only and use participants’ own synthetic data. See the [community data policy](https://github.com/soundskip/server/blob/main/docs/community-data.md) for details.

## The app and server you choose

The playback protocol doesn’t set a logging or retention policy. Check the policies of your podcast app and its marker service to see what they keep.
