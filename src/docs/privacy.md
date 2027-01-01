---
title: What leaves your device?
description: Your audio stays on your device or your chosen proxy host. What a marker service sees depends on whether you’re looking up a marker or sharing one.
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

Native player integrations keep the original feed and audio. If you choose the [self-hosted RSS proxy](/apps/#for-listeners), it keeps feed credentials and downloaded audio on your host and serves audio to your podcast app. Only explicit local approval permits edits. Community lookups and invitation-only contributions are separate, opt-in operations; neither sends audio or feed credentials to the community service. Private feeds must stay out of public lookups and contributions.

The proxy’s subscription URL contains an opaque bearer token: anyone with the URL can read that feed and its media. Treat it as a password. Keep it out of logs and public support requests, and check whether your podcast app sends subscription URLs to its own cloud service. Publisher metadata can still contain private links; the proxy does not anonymize a feed. Follow the [deployment privacy guidance](https://github.com/soundskip/proxy/blob/main/docs/deploy.md#network-and-authentication) and [operating guide](https://github.com/soundskip/proxy/blob/main/docs/operations.md) for private access, URL revocation, and local retention.

The playback protocol doesn’t set a logging or retention policy. Check the policies of your podcast app and its marker service to see what they keep.
