---
title: Experimental v1
description: Version 1 adds a shared way to identify episodes and support for matching MP3 frames.
---

## Identify the episode

Players can derive the same episode key from a public podcast identifier and the exact RSS item GUID. Never use a private or tokenized feed URL. If the episode has no GUID, v1 identity is unavailable.

A v0 key doesn’t automatically map to a v1 key. See the [identity rules](https://github.com/soundskip/protocol/blob/main/v1/SPEC.md#identity) for the required inputs.

## Look up annotations

```text
GET /v1/episodes/{episodeKey}/segments
```

The player sends the episode key. It doesn’t need to send the file, a hash of the whole file, or the feed URL.

## Match MP3 frames

For MP3, each anchor covers eight consecutive frames of the original MPEG-1 Layer III stream. The player checks the complete recording for an exact match. A re-encoded file can sound the same and still fail to match.

A match only locates a candidate interval. The audio between two matching anchors could include part of the show. Read the [v1 specification](https://github.com/soundskip/protocol/blob/main/v1/SPEC.md) before implementing playback.
