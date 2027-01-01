---
title: Protocol overview
description: Start with v1 if you’re adding Soundskip to a podcast player. The format is experimental.
---

Two listeners can have the same episode but different recordings. Soundskip gives their apps a common name for the episode and a way to find a marked break on each listener’s timeline.

## Identify the episode

Use the publisher’s public podcast GUID and the episode’s RSS item GUID. If there’s no podcast GUID, use the original public feed URL instead. Never use a private or tokenized URL.

Preserve both strings exactly. If the episode GUID is missing, you can’t derive a v1 key. Don’t substitute the title, a file hash or the download URL. See the [identity rules](https://github.com/soundskip/protocol/blob/main/v1/SPEC.md#identity).

## Look up markers

The player [requests segments](/protocol/v1/request-segments/) by episode key. A server or read-only mirror can serve these annotations from published files. The lookup doesn’t require a database connection, an audio upload or permission to contribute.

## Find candidates locally

Each annotation gives the player two exact audio fingerprints, called anchors. The player [checks the whole recording](/protocol/v1/matching/) for both. It uses the positions it found locally, never the reference times, to propose a break.

A match can still enclose part of the show. Your app decides whether to offer a skip.

## Try v1

The [Rust player API](https://github.com/soundskip/sdk/blob/main/docs/player.md) combines lookup and local matching. The [v1 specification](https://github.com/soundskip/protocol/blob/main/v1/SPEC.md) defines the contract for other implementations.
