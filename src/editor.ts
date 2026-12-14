import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';
import { fetchPlaylists, type CardConfig, type Hass, type Playlist } from './api';
import { icon } from './icons';
import { localize, type StrKey } from './i18n';

const LABELS: Record<string, StrKey> = {
  entity: 'ed_entity',
  layout: 'ed_layout',
  volume_step: 'ed_volume_step',
  height: 'ed_height',
  hidden_players: 'ed_hidden_players',
};

export class MassDeckCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _lists: { state: true },
    _err: { state: true },
    _open: { state: true },
  };

  static styles = css`
    .dd {
      margin-top: 24px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      border-radius: 8px;
      overflow: hidden;
    }
    .head {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      min-height: 56px;
      padding: 8px 12px 8px 16px;
      font: inherit;
      color: var(--primary-text-color);
      background: none;
      border: 0;
      text-align: left;
      cursor: pointer;
    }
    .head:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }
    .head .tx {
      flex: 1;
      min-width: 0;
    }
    .head b {
      display: block;
      font-size: 12px;
      font-weight: 400;
      color: var(--secondary-text-color);
    }
    .head span {
      display: block;
      font-size: 14px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .head svg {
      flex: none;
      transition: transform 0.15s;
    }
    .head[aria-expanded='true'] svg {
      transform: rotate(180deg);
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 4px 0;
      max-height: 320px;
      overflow-y: auto;
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
    }
    label {
      display: flex;
      align-items: center;
      gap: 12px;
      min-height: 48px;
      padding: 4px 16px;
      font-size: 14px;
      cursor: pointer;
    }
    label:hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
    input {
      width: 18px;
      height: 18px;
      margin: 0;
      accent-color: var(--primary-color);
      flex: none;
    }
    .cover {
      position: relative;
      width: 36px;
      height: 36px;
      border-radius: 6px;
      flex: none;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
    }
    .cover span {
      position: absolute;
      inset: 0;
      background-size: cover;
      background-position: center;
    }
    .nm {
      flex: 1;
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .msg {
      margin: 0;
      padding: 12px 16px;
      font-size: 13px;
      color: var(--secondary-text-color);
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
    }
  `;

  hass?: Hass;
  private _config?: CardConfig;
  private _lists?: Playlist[];
  private _err = false;
  private _open = false;
  private _loadedFor = '';

  setConfig(config: CardConfig): void {
    this._config = config;
  }

  private _t(key: StrKey, vars?: Record<string, string | number>): string {
    return localize(this.hass?.locale?.language ?? this.hass?.language, key, vars);
  }

  protected willUpdate(): void {
    const entity = this._config?.entity;
    if (!this.hass || !entity || this._loadedFor === entity) return;
    this._loadedFor = entity;
    fetchPlaylists(this.hass, entity).then(
      (lists) => {
        this._lists = lists;
        this._err = false;
      },
      () => (this._err = true),
    );
  }

  private _fire(config: CardConfig): void {
    this._config = config;
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
  }

  private _formChanged(e: CustomEvent): void {
    e.stopPropagation();
    const config = { ...this._config, ...e.detail.value } as CardConfig & Record<string, unknown>;
    for (const key of ['height', 'volume_step', 'hidden_players']) {
      const v = config[key];
      if (v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length)) delete config[key];
    }
    this._fire(config);
  }

  private _setHidden(uri: string, hide: boolean): void {
    const hidden = new Set(this._config?.hidden_playlists ?? []);
    if (hide) hidden.add(uri);
    else hidden.delete(uri);
    const config = { ...this._config } as CardConfig;
    if (hidden.size) config.hidden_playlists = [...hidden];
    else delete config.hidden_playlists;
    this._fire(config);
  }

  /** Dropdown with a cover next to every playlist; ticked playlists are hidden in the card. */
  private _playlistPicker(): TemplateResult {
    const hidden = this._config?.hidden_playlists ?? [];
    const lists = this._lists ?? [];
    const known = new Set(lists.map((p) => p.uri));
    // Hidden playlists that are no longer in the library stay listed, so they can be unticked.
    const rows: Playlist[] = [...lists, ...hidden.filter((u) => !known.has(u)).map((u) => ({ uri: u, name: u }))];
    const names = rows.filter((p) => hidden.includes(p.uri)).map((p) => p.name);
    return html`<div class="dd">
      <button class="head" aria-expanded=${this._open ? 'true' : 'false'} @click=${() => (this._open = !this._open)}>
        <div class="tx">
          <b>${this._t('ed_hidden_playlists')}</b>
          <span>${names.length ? `${names.length}: ${names.join(', ')}` : this._t('ed_none')}</span>
        </div>
        ${icon('chev', 20)}
      </button>
      ${!this._open
        ? nothing
        : this._err && !rows.length
          ? html`<p class="msg">${this._t('lists_error')}</p>`
          : !this._lists && !rows.length
            ? html`<p class="msg">${this._t('loading')}</p>`
            : !rows.length
              ? html`<p class="msg">${this._t('lists_empty')}</p>`
              : html`<ul>
                  ${rows.map(
                    (p) =>
                      html`<li>
                        <label>
                          <input
                            type="checkbox"
                            .checked=${hidden.includes(p.uri)}
                            @change=${(e: Event) => this._setHidden(p.uri, (e.target as HTMLInputElement).checked)}
                          />
                          <span class="cover"
                            >${icon('music', 18)}${p.image
                              ? html`<span style=${styleMap({ backgroundImage: `url("${p.image.replace(/"/g, '%22')}")` })}></span>`
                              : nothing}</span
                          >
                          <span class="nm">${p.name}</span>
                        </label>
                      </li>`,
                  )}
                </ul>`}
    </div>`;
  }

  protected render(): TemplateResult | typeof nothing {
    if (!this.hass || !this._config) return nothing;
    const player = { entity: { domain: 'media_player', integration: 'music_assistant' } };
    const schema = [
      { name: 'entity', required: true, selector: player },
      {
        name: 'layout',
        selector: {
          select: {
            mode: 'dropdown',
            options: [
              { value: 'classic', label: this._t('ed_layout_classic') },
              { value: 'compact', label: this._t('ed_layout_compact') },
              { value: 'cover', label: this._t('ed_layout_cover') },
            ],
          },
        },
      },
      { name: 'volume_step', selector: { number: { min: 1, max: 20, mode: 'box', unit_of_measurement: '%' } } },
      { name: 'height', selector: { number: { min: 300, max: 1200, mode: 'box', unit_of_measurement: 'px' } } },
      { name: 'hidden_players', selector: { entity: { ...player.entity, multiple: true } } },
    ];
    return html`<ha-form
        .hass=${this.hass}
        .data=${{ layout: 'classic', volume_step: 5, ...this._config }}
        .schema=${schema}
        .computeLabel=${(s: { name: string }) => this._t(LABELS[s.name])}
        @value-changed=${this._formChanged}
      ></ha-form>
      ${this._playlistPicker()}`;
  }
}

if (!customElements.get('mass-deck-card-editor')) customElements.define('mass-deck-card-editor', MassDeckCardEditor);
