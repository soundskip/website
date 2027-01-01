---
title: Request segments
description: Look up all the markers for one episode.
---

```text
GET /v0/episodes/{episodeKey}/segments
```

## Episode key

Supply a key of 1 to 64 ASCII characters. Start with a lowercase letter or digit. The remaining characters can also include hyphens and underscores. Use the key exactly as supplied.

## Response

A known key returns `200` and a JSON object with `version`, `episodeKey` and `segments`. A valid but unknown key returns `404`. Leave playback unchanged for any status other than `200`.

Check the entire response against the [validation rules](https://github.com/soundskip/protocol/blob/main/SPEC.md#response-validation) before matching. The returned key must equal the one you requested.

[Example response](https://github.com/soundskip/protocol/blob/main/examples/demo.json) · [OpenAPI description](https://github.com/soundskip/protocol/blob/main/openapi.json)
