---
title: Introduction
description: Soundskip is an open protocol for skipping podcast ads.
---

When one listener marks an ad break, your player can use that marker to find the break in your copy of the episode, even if you heard a different ad.

## Why timestamps fall short

You and a friend download the same episode. At the ten-minute mark, your friend hears a 60-second ad. You hear a 30-second one.

Skip to 11:00, the time your friend marked, and you’ll miss half a minute of the show. [Compare the two downloads](/compare/) to see why.

## How Soundskip finds the break

A Soundskip marker describes two short pieces of the show, one just before the ad and one just after. Your player looks for both in your download. If they match, it can offer to skip the audio in between.

## What your player shares

Your player sends an episode ID to the server to look up markers. It checks for matches locally, so [your audio stays on your device](/privacy/).

## Can I use it today?

Soundskip is experimental. We haven’t verified support in any [podcast apps](/apps/) yet. Developers can try the [Rust SDK](/apps/#for-app-developers) with sample audio.
