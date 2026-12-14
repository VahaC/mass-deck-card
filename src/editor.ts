import { LitElement, css, html, nothing, type TemplateResult } from 'lit';
import { fetchPlaylists, type CardConfig, type Hass, type Playlist } from './api';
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
  };

  static styles = css`
    h3 {
      margin: 24px 0 4px;
      font-size: 14px;
      font-weight: 500;
    }
    p {
      margin: 0 0 8px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    label {
      display: flex;
      align-items: center;
      gap: 12px;
      min-height: 40px;
      font-size: 14px;
      cursor: pointer;
    }
    input {
      width: 18px;
      height: 18px;
      accent-color: var(--primary-color);
      flex: none;
    }
  `;

  hass?: Hass;
  private _config?: CardConfig;
  private _lists?: Playlist[];
  private _err = false;
  private _loadedFor = '';

  setConfig(config: CardConfig): void {
    this._config = config;
  }

  private _t(key: StrKey): string {
    return localize(this.hass?.locale?.language ?? this.hass?.language, key);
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

  private _togglePlaylist(uri: string, show: boolean): void {
    const hidden = new Set(this._config?.hidden_playlists ?? []);
    if (show) hidden.delete(uri);
    else hidden.add(uri);
    const config = { ...this._config } as CardConfig;
    if (hidden.size) config.hidden_playlists = [...hidden];
    else delete config.hidden_playlists;
    this._fire(config);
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
    const hidden = this._config.hidden_playlists ?? [];
    return html`<ha-form
        .hass=${this.hass}
        .data=${{ layout: 'classic', volume_step: 5, ...this._config }}
        .schema=${schema}
        .computeLabel=${(s: { name: string }) => this._t(LABELS[s.name])}
        @value-changed=${this._formChanged}
      ></ha-form>
      <h3>${this._t('ed_playlists')}</h3>
      <p>${this._err ? this._t('lists_error') : this._lists ? this._t('ed_playlists_hint') : this._t('loading')}</p>
      ${(this._lists ?? []).map(
        (p) =>
          html`<label
            ><input
              type="checkbox"
              .checked=${!hidden.includes(p.uri)}
              @change=${(e: Event) => this._togglePlaylist(p.uri, (e.target as HTMLInputElement).checked)}
            />${p.name}</label
          >`,
      )}`;
  }
}

if (!customElements.get('mass-deck-card-editor')) customElements.define('mass-deck-card-editor', MassDeckCardEditor);
