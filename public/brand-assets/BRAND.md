# Using the Soundskip identity

![Soundskip](art/banner.svg)

The Soundskip arrow hops over a dot, just as playback skips an ad. Keep the arrow easy to spot and the background quiet. In a player, the episode title and playback controls take priority.

[Asset index](README.md) · [CSS variables](tokens.css)

## Name

Write **Soundskip** in sentences, headings, and app listings. The lowercase lettering belongs to the logo. Keep technical names literal, such as `soundskip` for the command and `soundskip/sdk` for the repository.

Use “Soundskip helps podcast players skip ads” when a reader needs a short introduction. When describing the SDK, mention that it processes audio locally. Don't promise that a player will find every ad.

## Logo

Use the [full-color logo](logos/soundskip.svg) on Ink for the first appearance of the name. The lowercase wordmark uses DM Sans Bold with custom spacing. The SVG includes the outlines, so use the file rather than typing the name.

| Placement | Artwork | Minimum display width |
| --- | --- | ---: |
| Dark header | [Full color](logos/soundskip.svg) or [Paper](logos/soundskip-paper.svg) | 144 px |
| Light header or black-and-white print | [Ink](logos/soundskip-ink.svg) | 144 px on screen |
| Compact space near the name | [Mark](logos/mark.svg), [Ink](logos/mark-ink.svg), or [Paper](logos/mark-paper.svg) | 24 px |
| Browser tab | [Small icon](icons/favicon.svg) | 16 px |

Leave at least **1/16 of the full logo width** empty on every side. A 240 px logo needs 15 px of space, so allow 270 px in the layout. Keep the waves outside that space. If the full logo won't fit, use the mark where readers already know the name.

Scale the artwork evenly. Keep the dot under the arch and the arrow pointing right, including in right-to-left layouts. Don't add a shadow, move the dot, or turn the mark into a play button.

For an image that identifies the project, use `alt="Soundskip"`. If adjacent text already names Soundskip, use `alt=""`. Give a linked logo an accessible name that describes its destination, such as “Soundskip home”.

## Color

For banners, badges and other artwork, start with Ink and Paper. For the editor and website, use the [interface palette](#app-and-website). Use Mist for the arrow and active controls. Reserve Sand for the dot or a small detail that deserves attention.

| Color | Hex | CSS variable | Role |
| --- | --- | --- | --- |
| Ink | `#090A0A` | `--soundskip-ink` | Artwork backgrounds, lettering on light surfaces |
| Deep | `#242627` | `--soundskip-deep` | Backgrounds for decorative waves |
| Slate | `#414649` | `--soundskip-slate` | Decorative strokes on Deep |
| Mist | `#8EA9C1` | `--soundskip-mist` | Arrow, links, active controls |
| Sand | `#D2BB99` | `--soundskip-sand` | Dot, small accents |
| Paper | `#F2F1ED` | `--soundskip-paper` | Wordmark, headings, body text |

### Contrast

These ratios apply to solid colors at full opacity. Use Ink for text on a Mist button. Reserve Slate for decoration. If you dim a control or place text over artwork, check the resulting contrast again.

| Foreground | On Ink | On Deep |
| --- | ---: | ---: |
| Paper | 17.5:1 | 13.4:1 |
| Mist | 8.1:1 | 6.2:1 |
| Sand | 10.7:1 | 8.2:1 |

Underline links within paragraphs. Pair changes in color with a label or a shape so listeners can recognize the current state without relying on color.

## App and website

Use Ink for both the app and the website. Group related controls on charcoal (`#171819`) and show the selected row on Deep. Let podcast covers supply most of the color in the library.

The [interface variables](tokens.css) start with `--soundskip-ui-`. Use `--soundskip-ui-muted` for timestamps and `--soundskip-ui-link` for links.

In the editor, draw the original audio in muted blue (`#8EA2B2`) and the selected range in light sand (`#DFCAA9`). Mark both ends with handles and show editable timestamps. Use the same colors in website examples, with labels and times so readers can follow the comparison without relying on color.

## Typography

Use **DM Sans** for artwork, documentation and controls. Use sentence case for headings and controls. Leave podcast and episode names as the publisher wrote them.

| Use | Family and weight | Starting size / line height |
| --- | --- | --- |
| Page or artwork title | DM Sans 700 | 36 / 40 px |
| Section title | DM Sans 700 | 24 / 32 px |
| Episode name | DM Sans 600 | 16 / 22 px |
| Body and controls | DM Sans 500 | 16 / 28 px |
| Timestamps and metadata | DM Sans 500 | 14 / 20 px |

[tokens.css](tokens.css) defines font stacks and weights without downloading fonts. Supply DM Sans in your project or use the system sans-serif fallback. Allow text to wrap when users increase the type size.

## Waves and layout

| Pattern | Placement | Crop |
| --- | --- | --- |
| [01](art/waves-01.svg) | Side panels | Rotate a quarter turn and crop against the right edge. |
| [02](art/waves-02.svg) | Wide headers | Let the shallow dip sit below the centered logo. |
| [03](art/waves.svg) | Social previews and avatar backgrounds | Keep the high point to the right of center. |

Keep every line the same width. Let the gaps open and close as the curves turn. Stagger the crests slightly so the lines move together without tracing identical paths. The source SVGs use a 20-unit stroke on a 640-unit canvas.

Use one pattern per composition. Crop the edges instead of stretching the lines. Use Slate on Deep for a pattern sample or Deep on Ink beside a logo. Avoid gradients, illustrations, and extra textures. Decorative waves get empty alt text.

In interfaces, start with 8 px between related items and 16 or 24 px around a group. Match the rounded ends of the arrow in the waveform strokes. Use a plain background behind text and playback controls.

## Applications

### GitHub

For a README, copy [the banner](art/banner.svg) into the repository that displays it. Its opaque Ink background works in both GitHub themes. Upload the [square avatar](icons/avatar-square.png) for your profile. GitHub rounds the corners for you.

For a repository preview, upload a **1280 × 640 PNG** in the repository's **Settings > General > Social preview** section. Committing the file alone does not set the preview. Use the [default preview](art/social.png) for `website`, `brand`, and `.github`. Only [Protocol](art/github/protocol.png), [SDK](art/github/sdk.png), and [Server](art/github/server.png) use labeled previews.

### Podcast players

Use the mark to indicate where playback skipped ahead. Keep it separate from the play and seek controls. Show the duration in text, such as “Skipped 30 seconds”. If the player can reverse the skip, put an “Undo” action beside the message.

## Voice

Tell listeners what happened in plain language. Use seconds or minutes in listener-facing messages and exact field names in technical documentation.

| Situation | Suggested copy |
| --- | --- |
| Playback skipped an ad | Skipped 30 seconds. |
| No matching markers | No ad markers found for this episode. |
| A lookup failed but playback continues | Couldn't load ad markers. Playback will continue. |

A missing marker doesn't mean the episode has no ads. Distinguish an empty result from a failed lookup.

## Third-party use

Name the integration accurately. For example, “Uses the Soundskip SDK” describes the relationship without suggesting an endorsement. Keep your own product name and icon prominent. Don't combine the Soundskip mark with another logo or call an integration official without approval.

Use the [Works with Soundskip badge](art/works-with-soundskip.svg) only for an integration you’ve tested. Describe which protocol version and features work. The badge is a compatibility statement by the app developer, not a certification from Soundskip.

This document describes presentation. It does not grant a trademark license or change any software license. Ask the maintainers before using the identity in a way that could suggest sponsorship or affiliation.
