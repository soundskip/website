---
title: Request segments
description: Fetch the markers for one episode from a v1 server or mirror.
---

```text
GET /v1/episodes/{episodeKey}/segments
```

## Episode key

Derive the key from [public podcast and episode identifiers](/protocol/v1/overview/#identify-the-episode). It consists of 64 lowercase hexadecimal characters. The server doesn’t need the listener’s file hash.

The protocol doesn’t specify a public server. Configure your own [v1 service](https://github.com/soundskip/server/blob/main/docs/v1.md) or use a [synthetic response](https://github.com/soundskip/protocol/blob/main/v1/examples/mp3.json) to test local matching.

## Response

A known key returns `200` with a JSON object containing `version`, `episodeKey` and `segments`. An unknown valid key returns `404`. Leave playback unchanged for any non-200 response.

Check that the version is the integer `1` and the returned key matches the requested key. A valid empty segment list means there are no markers to resolve.

## Validate before matching

Every segment in a response must use the same algorithm. Each contains the sponsor category, reference times, algorithm and two anchor digests. Reject the entire response if any segment is invalid.

The [validation rules](https://github.com/soundskip/protocol/blob/main/v1/SPEC.md#response-validation) include checks beyond the [JSON Schema](https://github.com/soundskip/protocol/blob/main/v1/segment-response.schema.json), such as rejecting duplicate field names. See also the [OpenAPI description](https://github.com/soundskip/protocol/blob/main/v1/openapi.json).
