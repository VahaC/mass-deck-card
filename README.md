# Mass Deck Card

A Home Assistant dashboard card for [Music Assistant](https://www.music-assistant.io/) players.
One card, four tabs:

1. **Player** — cover, title, seek bar, evenly spaced transport buttons, volume slider with `−` / `+` keys, mute, favourite.
2. **Queue** — the current queue; tap a track to play it, drag the handle to reorder, `×` to remove.
3. **Playlists** — your Music Assistant library playlists; tap to play. Unwanted playlists can be hidden in the card settings.
4. **Speakers** — pick which Music Assistant player the card controls.

Three layouts ship in the same card and are switched with one option:

| `layout`  | Look |
|-----------|------|
| `classic` | Big cover in the centre, volume slider with `−` / `+` at its ends, labelled tabs at the bottom. About 620 px tall. |
| `compact` | Low card: cover beside the title, large `−` / `+` keys, text tabs on top. About 400 px tall. |
| `cover`   | Full-width cover with the title over it, `−` / `+` as one stepper, icon tabs at the bottom. About 620 px tall. |

Colours follow the active Home Assistant theme (light or dark). The interface is in English or Ukrainian, following the Home Assistant language.

## Requirements

- Home Assistant with the **Music Assistant** integration.
- The **[Music Assistant Queue Items](https://github.com/droans/mass_queue)** (`mass_queue`) custom integration. It provides the queue list and the move / remove / play actions used by the Queue tab and by the favourite state. Without it the Player, Playlists and Speakers tabs still work.

## Installation

### HACS (custom repository)

1. HACS → ⋮ → **Custom repositories** → add `https://github.com/VahaC/mass-deck-card`, type **Dashboard**.
2. Install **Mass Deck Card** and reload the browser.

### Manual

1. Copy `dist/mass-deck-card.js` to `/config/www/mass-deck-card.js`.
2. Settings → Dashboards → ⋮ → **Resources** → add `/local/mass-deck-card.js` as a **JavaScript module**.
3. Reload the browser.

## Configuration

The card has a visual editor. In YAML:

```yaml
type: custom:mass-deck-card
entity: media_player.living_room
layout: classic
volume_step: 5
hidden_playlists:
  - library://playlist/12
hidden_players:
  - media_player.garage
```

| Option             | Default   | Description |
|--------------------|-----------|-------------|
| `entity`           | required  | Music Assistant `media_player` the card controls by default. |
| `layout`           | `classic` | `classic`, `compact` or `cover`. |
| `volume_step`      | `5`       | Percent added or removed by one press of `−` / `+`. Holding a key repeats. |
| `height`           | by layout | Card height in pixels. |
| `hidden_playlists` | none      | Playlist URIs left out of the Playlists tab. The visual editor fills this from a checklist. |
| `hidden_players`   | none      | Music Assistant players left out of the Speakers tab. |

The speaker picked on the Speakers tab is remembered per browser.

## Notes

- Reordering sends one `mass_queue.move_queue_item_up` / `_down` call per position, so a long drag takes a moment to settle. Music Assistant may refuse to move a track it has already buffered; the queue then snaps back.
- Live queue updates come from an event that Home Assistant delivers to admin users only. For other users the queue refreshes when the track changes and when the Queue tab is opened.
- Tapping a playlist replaces the queue and starts playing.

## Development

```
npm install
npm run build     # type-check and bundle to dist/mass-deck-card.js
npm run dev       # serve the test page at http://localhost:5179/dev/
```

`dev/index.html` renders all three layouts in a dark and a light theme against a fake `hass` object, so the card can be worked on without Home Assistant.

## License

MIT
