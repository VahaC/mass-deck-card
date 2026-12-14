# Mass Deck Card

A Home Assistant dashboard card for [Music Assistant](https://www.music-assistant.io/) players.
One card, four tabs:

1. **Player** — cover, title, seek bar, evenly spaced transport buttons, volume slider with `−` / `+` keys, mute, favourite.
2. **Queue** — the current queue; tap a track to play it, drag the handle to reorder, `×` to remove.
3. **Playlists** — your Music Assistant library playlists; tap to play. Unwanted playlists can be hidden in the card settings.
4. **Speakers** — pick which Music Assistant player the card controls.

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=VahaC&repository=mass-deck-card&category=plugin)

## Screenshots

The three layouts — `classic`, `compact`, `cover` — on the Player tab:

![Player tab in the dark theme](docs/player-dark.png)
![Player tab in the light theme](docs/player-light.png)

Queue, Playlists and Speakers tabs:

![Queue, Playlists and Speakers tabs in the dark theme](docs/tabs-dark.png)
![Queue, Playlists and Speakers tabs in the light theme](docs/tabs-light.png)

## Layouts

Three layouts ship in the same card and are switched with one option:

| `layout`  | Look |
|-----------|------|
| `classic` | Big cover in the centre, volume slider with `−` / `+` at its ends, labelled tabs at the bottom. About 620 px tall. |
| `compact` | Low card: cover beside the title, large `−` / `+` keys, text tabs on top. About 400 px tall. |
| `cover`   | Full-width cover with the title over it, `−` / `+` as one stepper, icon tabs at the bottom. About 620 px tall. |

Colours follow the active Home Assistant theme (light or dark). The interface is in English or Ukrainian, following the Home Assistant language.

## Requirements

- Home Assistant 2026.11 or newer (it has the Marketplace built in, under **Settings → Marketplace**).
- The **Music Assistant** integration.
- The **[Music Assistant Queue Items](https://github.com/droans/mass_queue)** (`mass_queue`) custom integration. It provides the queue list and the move / remove / play actions used by the Queue tab and by the favourite state. Without it the Player, Playlists and Speakers tabs still work.

## Installation

### One click (Marketplace)

Each button opens the matching page in your own Home Assistant; confirm there and the Marketplace does the rest.

| Step | Button |
|------|--------|
| 1. Add the Music Assistant integration (skip if you already have it) | [![Add the Music Assistant integration](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=music_assistant) |
| 2. Install the `mass_queue` integration from the Marketplace | [![Open mass_queue in the Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=droans&repository=mass_queue&category=integration) |
| 3. Set up `mass_queue` | [![Add the mass_queue integration](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mass_queue) |
| 4. Install Mass Deck Card from the Marketplace, then reload the browser | [![Open Mass Deck Card in the Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=VahaC&repository=mass-deck-card&category=plugin) |

This card is not in the Marketplace catalog yet, so the button first offers to add it as a custom repository; that needs the GitHub connection of the Marketplace. The Marketplace downloads the card and registers the dashboard resource by itself. Then add the card: dashboard → **Add card** → **Mass Deck**.

### Marketplace by hand

1. **Settings → Marketplace**, under **GitHub link** enter `https://github.com/VahaC/mass-deck-card`.
2. Install **Mass Deck Card** and reload the browser.

On Home Assistant older than 2026.11 the same repository installs through HACS as a custom repository of type Dashboard.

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

Add `?theme=dark` or `?theme=light` to show one theme, and `&shot=tabs` to open a different tab in each layout. The README screenshots are taken that way.

## License

MIT
