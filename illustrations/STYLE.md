# How the illustrations are drawn

The look is an architect's elevation: things seen straight from the front, standing on one ground line, drawn with an even thin line. It matches the shared UI, which is white cards, slate greys, thin borders and small corners. One calm half circle in the product's colour stands behind each scene.

## Rules that make it one family

1. **One idea per picture.** If you need "and" to say what it shows, take something out.
2. **The product's colour marks what matters**: the folder waiting for its first sheet, the cable to plug in, the door, the pin. Everything else is white and grey. At most one warm yellow detail (lamp, helmet, kurta).
3. **Everything stands on the ground line.** Nothing floats, except signs: a map pin, a tick, a signal.
4. **Things have an outline, signs don't.** You can touch a phone, so it is outlined. A pin or tick is a flat shape.
5. **Dotted means "not there" or "invisible"**: the first entry still to come, a lost signal, the edge of the check-in area.
6. **No words, no letters.** ₹ is the only sign allowed.

## Canvas

| | Large | Small |
|---|---|---|
| Use at | about 160 px wide and more | less than about 160 px |
| viewBox | `0 0 480 360` | `0 0 96 72` |
| Ground line | y = 300, from 56 to 400, then a short dash 412 to 424. Buildings may use 20 to 464 | y = 62, from 10 to 78, dash 84 to 86 |
| Half circle | centre 240,300, radius 160 | centre 48,62, radius 36 |
| Outline | 2.5 | 2 |
| Inner lines | 2, brickwork 1.5 | 1.5 to 2 |
| Corners | 6 to 10, phones 12 | 2 to 4 |

Line ends and joins are round. Leave at least 40 px of empty space above the scene in the large size. The small one is a new drawing with the one or two main objects, not the large one shrunk.

### Wide

For a scene that runs across a page, such as the street on the company site. Mark it `"wide": true` in `list.json`.

- viewBox `0 0 960 360`, used from about 320 px wide. Outline, inner lines and corners as in the large size.
- Ground line y = 300, from 24 to 934, then a short dash 942 to 950. Leave at least 40 px of empty space above.
- Half circle: centre 480,300, radius 230. One, not one per building.
- Still one idea: one street, not four pictures side by side. Two people at most, about 70 px tall.
- The small drawing stays 4:3 and shows the two or three plainest things of the scene.

## Depth

Light comes from the left. Depth is shown by overlap and by one darker strip or side on the right (`shade` on white things, `deep` on coloured ones). No gradients, no shadows, no perspective, except door leaves and flaps that open towards you.

## Colours

All colours are variables with a fallback, so a picture follows light and dark mode by itself. Values: `src/illustrations/illustrations.css`.

| Name | For |
|---|---|
| `ink` | outlines, small dark things |
| `soft` | inner lines, lost signals |
| `paper`, `shade`, `stone` | white surfaces, their shaded side, openings and metal |
| `accent`, `deep`, `on` | the product's colour, its shaded side, signs drawn on it |
| `tint` | how strong the half circle is (0.1 light, 0.16 dark) |
| `leaf`, `sun`, `glow`, `ok` | plants, yellow detail, lamp light, "it worked" |

Greys come from the shared UI. Product colours come from `tokens/branding_tokens.json`; HR uses the shared indigo, like its Android icon. Shared pictures (`product: null`) are indigo and take the product's colour where one is named.

Skin tones are fixed: `#d09a70`, `#b67a52`, `#8a5636`. Hair is `#3b3340`. Vary them within the set. Thin lines on `sun` and `glow` (the ₹ on a coin, a lamp in a lit room) use `#3b3340` too, because `ink` turns light on dark screens.

## People

Only where the scene needs them. About seven heads tall, no face, calm posture, everyday Indian work or campus clothes. Seen from behind where they walk into a place. They never cover what the picture is about: a list, a sign, a parcel. Things in their hands keep a believable size. If a figure looks awkward, draw the scene without it.

## Goods

A picture that stands for a whole group of goods shows one thing, large, standing on the ground line, with nothing around it. Draw the plainest example of the group and give the product's colour to the part you use or connect: the fitting, the lid, the lever. No brand, size or rating on it.

## The same thing means the same everywhere

The front door with the round window is the way in: open with the light on (welcome), closed with a rope (no access). A letter is something sent to a person. Dotted arcs are a signal, grey when it is lost. A green tick stands only where something is confirmed. A rope across the way means no access, so there is none at an open door. Coins are yellow, whatever the product's colour.

## Never

Flags, religious or political signs (a lotus or an open palm is a party's sign in India), real brands or payment marks, real people, a code that can be scanned, blobs with floating icons, cartoon faces, emoji.

## Adding a picture

1. Draw `name.svg` and `small/name.svg`, using only the colour variables above. Prefix any `id` with the picture's name.
2. Add it to `list.json` with what it shows and when to use it.
3. Run `npm run illustrations`, which checks the rules it can check, then `npm run build`, then `npm run gallery -- <output.html>` and look at it on light and dark at 96, 240 and 480 px.
