---
title: Protocol overview
description: Version 0 uses caller-supplied episode keys and exact PCM audio matches.
---

A player looks up a set of markers by episode key. It checks the response, then compares the markers with local audio. The player decides whether to offer a skip.

## Episode keys

The player and the server must agree on the same key for an episode. Unlike [experimental v1](/protocol/v1/overview/), v0 doesn’t prescribe how to generate a key from a feed URL or episode GUID.

## Segments

Each segment describes a sponsor break in a reference recording. It carries the start and end times in that recording and two fingerprints called anchors. The [response](/protocol/v0/request-segments/) can contain multiple segments or none at all.

## Local playback

The player uses the [v0 matching rules](/protocol/v0/matching/) to locate breaks in its own recording. The reference times never tell the player where to seek.

Version 0 requires unchanged audio at both anchors. Even a small change in volume can prevent a match. See the [Soundskip v0 specification](https://github.com/soundskip/protocol/blob/main/SPEC.md) for the full contract.
