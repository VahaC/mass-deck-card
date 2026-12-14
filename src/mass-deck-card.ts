import { LitElement, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { live } from 'lit/directives/live.js';
import { styleMap } from 'lit/directives/style-map.js';
import { styles } from './styles';
import { icon } from './icons';
import { localize, type StrKey } from './i18n';
import {
  MASS_EVENT,
  fetchPlaylists,
  fetchQueue,
  massPlayers,
  playerName,
  type CardConfig,
  type Hass,
  type HassEntity,
  type Layout,
  type Playlist,
  type QueueItem,
} from './api';
import './editor';

type Tab = 'now' | 'queue' | 'lists' | 'spk';

const TABS: Array<{ id: Tab; icon: string; key: StrKey }> = [
  { id: 'now', icon: 'music', key: 'tab_now' },
  { id: 'queue', icon: 'queue', key: 'tab_queue' },
  { id: 'lists', icon: 'library', key: 'tab_lists' },
  { id: 'spk', icon: 'speaker', key: 'tab_spk' },
];
const LAYOUTS: Layout[] = ['classic', 'compact', 'cover'];
const DEFAULT_HEIGHT: Record<Layout, number> = { classic: 620, compact: 404, cover: 620 };
/** How long a value the user just set wins over the state reported by Home Assistant. */
const LOCAL_TTL = 2000;

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s) % 60).padStart(2, '0')}`;

export class MassDeckCard extends LitElement {
  static styles = styles;

  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _tab: { state: true },
    _player: { state: true },
    _queue: { state: true },
    _queueErr: { state: true },
    _lists: { state: true },
    _listsErr: { state: true },
    _volLocal: { state: true },
    _seekLocal: { state: true },
    _favLocal: { state: true },
    _dragId: { state: true },
    _tick: { state: true },
  };

  hass?: Hass;
  private _config?: CardConfig;
  private _tab: Tab = 'now';
  private _player = '';
  private _queue: QueueItem[] = [];
  private _queueErr = false;
  private _lists?: Playlist[];
  private _listsErr = false;
  private _volLocal?: { v: number; t: number };
  private _seekLocal?: { v: number; t: number };
  private _favLocal?: boolean;
  private _dragId?: string;
  private _tick = 0;

  private _trackKey = '';
  private _dragFrom = -1;
  private _moving = false;
  private _listsLoading = false;
  private _unsub?: () => void;
  private _subscribed = false;
  private _timer?: number;
  private _queueTimer?: number;
  private _volTimer?: number;
  private _volSent = 0;
  private _holdTimeout?: number;
  private _holdInterval?: number;

  // ---------- Lovelace API ----------

  static getConfigElement(): HTMLElement {
    return document.createElement('mass-deck-card-editor');
  }

  static getStubConfig(hass: Hass): Partial<CardConfig> {
    return { entity: massPlayers(hass)[0]?.entity_id ?? '', layout: 'classic' };
  }

  setConfig(config: CardConfig): void {
    if (!config?.entity) throw new Error('mass-deck-card: "entity" is required (a Music Assistant media_player).');
    if (config.layout && !LAYOUTS.includes(config.layout)) {
      throw new Error(`mass-deck-card: "layout" must be one of ${LAYOUTS.join(', ')}.`);
    }
    this._config = config;
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(this._storeKey);
    } catch {
      /* storage may be blocked */
    }
    this._player = stored && !(config.hidden_players ?? []).includes(stored) ? stored : config.entity;
  }

  getCardSize(): number {
    return Math.ceil(this._height / 50);
  }

  // ---------- lifecycle ----------

  connectedCallback(): void {
    super.connectedCallback();
    this._timer = window.setInterval(() => {
      if (this._st?.state === 'playing' || this._volLocal || this._seekLocal) this._tick++;
      if (this._volLocal && Date.now() - this._volLocal.t > LOCAL_TTL) this._volLocal = undefined;
      if (this._seekLocal && Date.now() - this._seekLocal.t > LOCAL_TTL) this._seekLocal = undefined;
    }, 1000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearInterval(this._timer);
    window.clearTimeout(this._queueTimer);
    this._holdEnd();
    this._unsub?.();
    this._unsub = undefined;
    this._subscribed = false;
  }

  protected willUpdate(changed: PropertyValues): void {
    if (!this.hass || !this._config) return;
    if (this._player && !this.hass.states[this._player] && this.hass.states[this._config.entity]) {
      this._player = this._config.entity;
    }
    if (!this._subscribed) {
      this._subscribed = true;
      // Queue change events need an admin user; without them the card still refreshes on track change.
      this.hass.connection
        .subscribeEvents((ev) => this._onMassEvent(ev.data), MASS_EVENT)
        .then((unsub) => {
          if (this.isConnected) this._unsub = unsub;
          else unsub();
        })
        .catch(() => undefined);
    }
    if (changed.has('hass') || changed.has('_player')) {
      const a = this._st?.attributes;
      const key = `${this._player}|${a?.active_queue}|${a?.media_content_id}`;
      if (key !== this._trackKey) {
        this._trackKey = key;
        this._favLocal = undefined;
        this._seekLocal = undefined;
        this._scheduleQueue(0);
      }
    }
  }

  // ---------- state helpers ----------

  private get _storeKey(): string {
    return `mass-deck-card.player.${this._config?.entity}`;
  }

  private get _layout(): Layout {
    return this._config?.layout ?? 'classic';
  }

  private get _height(): number {
    return this._config?.height || DEFAULT_HEIGHT[this._layout];
  }

  private get _st(): HassEntity | undefined {
    return this.hass?.states[this._player];
  }

  private _t(key: StrKey, vars?: Record<string, string | number>): string {
    return localize(this.hass?.locale?.language ?? this.hass?.language, key, vars);
  }

  private _call(domain: string, service: string, data: Record<string, unknown> = {}, entity?: string): Promise<unknown> {
    return this.hass!.callService(domain, service, data, entity ? { entity_id: entity } : undefined).catch((e) =>
      console.warn(`mass-deck-card: ${domain}.${service} failed`, e),
    );
  }

  private _mp(service: string, data: Record<string, unknown> = {}, entity = this._player): Promise<unknown> {
    return this._call('media_player', service, data, entity);
  }

  private _volume(st: HassEntity): number {
    if (this._volLocal && Date.now() - this._volLocal.t < LOCAL_TTL) return this._volLocal.v;
    return Math.round((st.attributes.volume_level ?? 0) * 100);
  }

  private _position(st: HassEntity): number {
    const a = st.attributes;
    let pos = Number(a.media_position ?? 0);
    if (st.state === 'playing' && a.media_position_updated_at) {
      pos += (Date.now() - Date.parse(a.media_position_updated_at)) / 1000;
    }
    return clamp(pos, 0, Number(a.media_duration) || pos);
  }

  private _curIndex(): number {
    const id = this._st?.attributes.media_content_id;
    return id ? this._queue.findIndex((q) => q.media_content_id === id) : -1;
  }

  private _favButton(): string | undefined {
    const ents = this.hass?.entities;
    const dev = ents?.[this._player]?.device_id;
    if (!ents || !dev) return undefined;
    return Object.values(ents).find(
      (e) =>
        e.device_id === dev &&
        e.entity_id.startsWith('button.') &&
        (e.translation_key === 'favorite_current_song' || e.entity_id.includes('favorite')),
    )?.entity_id;
  }

  // ---------- data ----------

  private _onMassEvent(data: any): void {
    const type = String(data?.type ?? '');
    if (!type.startsWith('queue')) return;
    if (data.object_id && data.object_id !== this._st?.attributes.active_queue) return;
    this._scheduleQueue(300);
  }

  private _scheduleQueue(delay: number): void {
    window.clearTimeout(this._queueTimer);
    this._queueTimer = window.setTimeout(() => this._refreshQueue(), delay);
  }

  private async _refreshQueue(): Promise<void> {
    if (!this.hass || this._dragId || this._moving) return;
    const entity = this._player;
    if (!this.hass.states[entity]) return;
    try {
      const items = await fetchQueue(this.hass, entity);
      if (entity !== this._player || this._dragId || this._moving) return;
      this._queue = items;
      this._queueErr = false;
    } catch (e) {
      console.warn('mass-deck-card: could not load the queue', e);
      this._queueErr = true;
    }
  }

  private async _loadLists(force = false): Promise<void> {
    if (!this.hass || this._listsLoading || (this._lists && !force)) return;
    this._listsLoading = true;
    this._listsErr = false;
    try {
      this._lists = await fetchPlaylists(this.hass, this._player);
    } catch (e) {
      console.warn('mass-deck-card: could not load playlists', e);
      this._listsErr = true;
    } finally {
      this._listsLoading = false;
    }
  }

  // ---------- actions ----------

  private _setTab(tab: Tab): void {
    this._tab = tab;
    if (tab === 'lists') void this._loadLists();
    if (tab === 'queue') this._scheduleQueue(0);
  }

  private _setVolume(v: number): void {
    v = clamp(Math.round(v), 0, 100);
    this._volLocal = { v, t: Date.now() };
    window.clearTimeout(this._volTimer);
    const send = () => {
      this._volSent = Date.now();
      void this._mp('volume_set', { volume_level: v / 100 });
    };
    // Dragging the slider fires many events; send at most one call per 150 ms.
    if (Date.now() - this._volSent > 150) send();
    else this._volTimer = window.setTimeout(send, 150);
  }

  private _step(dir: number): void {
    const st = this._st;
    if (st) this._setVolume(this._volume(st) + dir * (this._config?.volume_step || 5));
  }

  private _holdStart(e: PointerEvent, dir: number): void {
    if (e.button !== 0) return;
    this._holdEnd();
    this._step(dir);
    this._holdTimeout = window.setTimeout(() => {
      this._holdInterval = window.setInterval(() => this._step(dir), 160);
    }, 450);
  }

  private _holdEnd = (): void => {
    window.clearTimeout(this._holdTimeout);
    window.clearInterval(this._holdInterval);
  };

  private _toggleFav(fav: boolean): void {
    this._favLocal = !fav;
    if (fav) void this._call('mass_queue', 'unfavorite_current_item', { entity: this._player });
    else void this._call('button', 'press', {}, this._favButton());
  }

  private _cycleRepeat(st: HassEntity): void {
    const next = ({ off: 'all', all: 'one', one: 'off' } as Record<string, string>)[st.attributes.repeat ?? 'off'] ?? 'off';
    void this._mp('repeat_set', { repeat: next });
  }

  private _seek(st: HassEntity, pct: number): void {
    const dur = Number(st.attributes.media_duration) || 0;
    if (dur) void this._mp('media_seek', { seek_position: (dur * pct) / 100 });
  }

  private _playQueueItem(id: string): void {
    void this._call('mass_queue', 'play_queue_item', { entity: this._player, queue_item_id: id });
  }

  private _removeQueueItem(id: string): void {
    this._queue = this._queue.filter((q) => q.queue_item_id !== id);
    void this._call('mass_queue', 'remove_queue_item', { entity: this._player, queue_item_id: id }).then(() =>
      this._scheduleQueue(300),
    );
  }

  private _playPlaylist(p: Playlist): void {
    void this._call('music_assistant', 'play_media', { media_id: p.uri, media_type: 'playlist', enqueue: 'replace' }, this._player);
    this._tab = 'now';
  }

  private _selectPlayer(id: string): void {
    if (id === this._player) return;
    this._player = id;
    this._queue = [];
    this._volLocal = undefined;
    try {
      localStorage.setItem(this._storeKey, id);
    } catch {
      /* storage may be blocked */
    }
  }

  // ---------- drag to reorder ----------

  private _dragStart(e: PointerEvent, id: string): void {
    if (e.button !== 0 || this._moving) return;
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    this._dragFrom = this._queue.findIndex((q) => q.queue_item_id === id);
    this._dragId = id;
  }

  private _dragMove(e: PointerEvent): void {
    if (!this._dragId) return;
    const rows = [...this.renderRoot.querySelectorAll<HTMLElement>('.q li')];
    let to = rows.findIndex((r) => e.clientY < r.getBoundingClientRect().bottom);
    if (to < 0) to = rows.length - 1;
    to = Math.max(to, this._curIndex() + 1);
    const from = this._queue.findIndex((q) => q.queue_item_id === this._dragId);
    if (from >= 0 && to !== from) {
      const q = [...this._queue];
      q.splice(to, 0, q.splice(from, 1)[0]);
      this._queue = q;
    }
    const pane = this.renderRoot.querySelector<HTMLElement>('.pane');
    if (pane) {
      const r = pane.getBoundingClientRect();
      if (e.clientY < r.top + 32) pane.scrollTop -= 12;
      else if (e.clientY > r.bottom - 32) pane.scrollTop += 12;
    }
  }

  private async _dragEnd(): Promise<void> {
    const id = this._dragId;
    if (!id) return;
    this._dragId = undefined;
    const delta = this._queue.findIndex((q) => q.queue_item_id === id) - this._dragFrom;
    if (!delta) return;
    // mass_queue moves an item one position per call.
    const service = delta > 0 ? 'move_queue_item_down' : 'move_queue_item_up';
    this._moving = true;
    try {
      for (let i = 0; i < Math.abs(delta); i++) {
        await this.hass!.callService('mass_queue', service, { entity: this._player, queue_item_id: id });
      }
    } catch (e) {
      console.warn('mass-deck-card: could not move the queue item', e);
    } finally {
      this._moving = false;
      void this._refreshQueue();
    }
  }

  // ---------- templates: shared ----------

  private _cover(url: string | undefined, note: number): TemplateResult {
    return html`<span class="cover"
      >${note ? icon('music', note) : nothing}${url
        ? html`<span class="img" style=${styleMap({ backgroundImage: `url("${url.replace(/"/g, '%22')}")` })}></span>`
        : nothing}</span
    >`;
  }

  private _range(
    value: number,
    cls: string,
    label: string,
    onInput: (v: number) => void,
    onChange?: (v: number) => void,
    disabled = false,
  ): TemplateResult {
    return html`<input
      type="range"
      class=${cls}
      min="0"
      max="100"
      step="1"
      aria-label=${label}
      ?disabled=${disabled}
      style="--v:${value}%"
      .value=${live(String(Math.round(value)))}
      @input=${(e: Event) => onInput(Number((e.target as HTMLInputElement).value))}
      @change=${(e: Event) => onChange?.(Number((e.target as HTMLInputElement).value))}
    />`;
  }

  private _chip(st: HassEntity): TemplateResult {
    return html`<button class="chip" aria-label=${this._t('change_speaker')} @click=${() => this._setTab('spk')}>
      ${icon(this._kind(st), 18)}<span>${playerName(st)}</span>${icon('chev', 16)}
    </button>`;
  }

  private _fav(st: HassEntity): TemplateResult | typeof nothing {
    if (!st.attributes.media_title || !this._favButton()) return nothing;
    const cur = this._queue[this._curIndex()];
    const fav = this._favLocal ?? cur?.favorite ?? false;
    return html`<button
      class="ib ${fav ? 'act' : ''}"
      aria-label=${this._t(fav ? 'fav_remove' : 'fav_add')}
      aria-pressed=${fav ? 'true' : 'false'}
      @click=${() => this._toggleFav(fav)}
    >
      ${icon(fav ? 'heartFull' : 'heart')}
    </button>`;
  }

  private _progress(st: HassEntity, inline: boolean): TemplateResult {
    const dur = Number(st.attributes.media_duration) || 0;
    const pos = this._seekLocal ? (dur * this._seekLocal.v) / 100 : this._position(st);
    const pct = dur ? clamp((pos / dur) * 100, 0, 100) : 0;
    const range = this._range(
      pct,
      'thin',
      this._t('seek'),
      (v) => (this._seekLocal = { v, t: Date.now() }),
      (v) => this._seek(st, v),
      !dur,
    );
    const a = dur ? fmt(pos) : '–:––';
    const b = dur ? fmt(dur) : '–:––';
    return inline
      ? html`<div class="prog inline"><span>${a}</span>${range}<span>${b}</span></div>`
      : html`<div class="prog">${range}<div class="times"><span>${a}</span><span>${b}</span></div></div>`;
  }

  private _transport(st: HassEntity): TemplateResult {
    const playing = st.state === 'playing';
    const off = st.state === 'unavailable';
    const repeat = st.attributes.repeat ?? 'off';
    return html`<div class="tr">
      <button
        class="ib ${st.attributes.shuffle ? 'act' : 'dim'}"
        aria-label=${this._t('shuffle')}
        aria-pressed=${st.attributes.shuffle ? 'true' : 'false'}
        ?disabled=${off}
        @click=${() => this._mp('shuffle_set', { shuffle: !st.attributes.shuffle })}
      >
        ${icon('shuffle')}
      </button>
      <button class="ib skip" aria-label=${this._t('prev')} ?disabled=${off} @click=${() => this._mp('media_previous_track')}>
        ${icon('prev', 26)}
      </button>
      <button class="play" aria-label=${this._t(playing ? 'pause' : 'play')} ?disabled=${off} @click=${() => this._mp('media_play_pause')}>
        ${icon(playing ? 'pause' : 'play', 30)}
      </button>
      <button class="ib skip" aria-label=${this._t('next')} ?disabled=${off} @click=${() => this._mp('media_next_track')}>
        ${icon('next', 26)}
      </button>
      <button
        class="ib ${repeat === 'off' ? 'dim' : 'act'}"
        aria-label="${this._t('repeat')}: ${repeat}"
        ?disabled=${off}
        @click=${() => this._cycleRepeat(st)}
      >
        ${icon('repeat')}${repeat === 'one' ? html`<span class="one">1</span>` : nothing}
      </button>
    </div>`;
  }

  private _volBtn(dir: 1 | -1, cls: string): TemplateResult {
    return html`<button
      class=${cls}
      aria-label=${this._t(dir > 0 ? 'vol_up' : 'vol_down')}
      @pointerdown=${(e: PointerEvent) => this._holdStart(e, dir)}
      @pointerup=${this._holdEnd}
      @pointerleave=${this._holdEnd}
      @pointercancel=${this._holdEnd}
      @contextmenu=${(e: Event) => e.preventDefault()}
      @click=${(e: MouseEvent) => {
        // Pointer presses are handled above; this covers keyboard activation.
        if (e.detail === 0) this._step(dir);
      }}
    >
      ${icon(dir > 0 ? 'plus' : 'minus')}
    </button>`;
  }

  private _volumeRow(st: HassEntity): TemplateResult {
    const muted = !!st.attributes.is_volume_muted;
    const v = this._volume(st);
    const mute = html`<button
      class="ib ${muted ? 'act' : ''}"
      aria-label=${this._t(muted ? 'unmute' : 'mute')}
      @click=${() => this._mp('volume_mute', { is_volume_muted: !muted })}
    >
      ${icon(muted ? 'mute' : 'vol')}
    </button>`;
    const val = html`<span class="val">${v}%</span>`;
    const slider = (cls: string) => this._range(v, cls, this._t('volume'), (n) => this._setVolume(n));
    if (this._layout === 'compact') {
      return html`<div class="vol">
        ${mute}${this._volBtn(-1, 'sq')}
        <div class="thickwrap">${slider('thick')}${val}</div>
        ${this._volBtn(1, 'sq')}
      </div>`;
    }
    if (this._layout === 'cover') {
      return html`<div class="vol">
        ${mute}${slider('')}${val}
        <div class="stepper">${this._volBtn(-1, 'ib')}${this._volBtn(1, 'ib')}</div>
      </div>`;
    }
    return html`<div class="vol">${mute}${this._volBtn(-1, 'ib')}${slider('')}${this._volBtn(1, 'ib')}${val}</div>`;
  }

  private _tabs(): TemplateResult {
    const style = this._layout === 'compact' ? 'text' : this._layout === 'cover' ? 'icons' : 'labels';
    return html`<nav class="tabs ${style}">
      ${TABS.map(
        (t) =>
          html`<button
            class=${this._tab === t.id ? 'on' : ''}
            aria-label=${this._t(t.key)}
            aria-current=${this._tab === t.id ? 'page' : 'false'}
            @click=${() => this._setTab(t.id)}
          >
            ${style === 'text'
              ? this._t(t.key)
              : style === 'icons'
                ? icon(t.icon, 24)
                : html`<span class="pill">${icon(t.icon, 20)}</span>${this._t(t.key)}`}
          </button>`,
      )}
    </nav>`;
  }

  private _mini(st: HassEntity, pos: 'top' | 'bot'): TemplateResult {
    const playing = st.state === 'playing';
    return html`<div class="mini ${pos}">
      ${this._cover(this._art(st), 20)}
      <div class="tx">
        <b class="ell">${st.attributes.media_title ?? this._t('nothing_playing')}</b>
        <span class="ell">${[st.attributes.media_artist, playerName(st)].filter(Boolean).join(' · ')}</span>
      </div>
      <button class="ib" aria-label=${this._t('prev')} @click=${() => this._mp('media_previous_track')}>${icon('prev')}</button>
      <button class="ib" aria-label=${this._t(playing ? 'pause' : 'play')} @click=${() => this._mp('media_play_pause')}>
        ${icon(playing ? 'pause' : 'play', 24)}
      </button>
      <button class="ib" aria-label=${this._t('next')} @click=${() => this._mp('media_next_track')}>${icon('next')}</button>
    </div>`;
  }

  private _art(st: HassEntity): string | undefined {
    return st.attributes.entity_picture_local ?? st.attributes.entity_picture ?? undefined;
  }

  private _kind(st: HassEntity): string {
    return st.attributes.mass_player_type === 'group' || (st.attributes.group_members?.length ?? 0) > 1 ? 'group' : 'speaker';
  }

  // ---------- templates: tabs ----------

  private _now(st: HassEntity): TemplateResult {
    const meta = html`<div class="meta">
      <p class="t1 clamp2">${st.attributes.media_title ?? this._t('nothing_playing')}</p>
      <p class="t2 ell">${st.attributes.media_artist ?? ''}</p>
      ${this._layout === 'compact' ? html`<div class="dev">${this._chip(st)}${this._fav(st)}</div>` : nothing}
    </div>`;
    if (this._layout === 'compact') {
      return html`<div class="now compact">
        <div class="head">${this._cover(this._art(st), 36)}${meta}</div>
        ${this._progress(st, true)}${this._transport(st)}${this._volumeRow(st)}
      </div>`;
    }
    if (this._layout === 'cover') {
      return html`<div class="now cover-first">
        <div class="hero">
          ${this._cover(this._art(st), 72)}
          <div class="scrim"></div>
          <div class="topbar">${this._chip(st)}${this._fav(st)}</div>
          ${meta}
        </div>
        <div class="rest">${this._progress(st, false)}${this._transport(st)}${this._volumeRow(st)}</div>
      </div>`;
    }
    return html`<div class="now classic">
      <div class="hd">${this._chip(st)}${this._fav(st)}</div>
      ${this._cover(this._art(st), 56)}${meta}${this._progress(st, false)}${this._transport(st)}${this._volumeRow(st)}
    </div>`;
  }

  private _queuePane(): TemplateResult {
    if (this._queueErr && !this._queue.length) {
      return html`<p class="msg">${this._t('queue_error')}<button @click=${() => this._refreshQueue()}>${this._t('retry')}</button></p>`;
    }
    if (!this._queue.length) return html`<p class="msg">${this._t('queue_empty')}</p>`;
    const cur = this._curIndex();
    const dense = this._layout === 'compact';
    return html`<div class="ph"><span>${this._t('up_next', { n: this._queue.length - cur - 1 })}</span></div>
      <ul class="q ${dense ? 'dense' : ''}">
        ${repeat(
          this._queue,
          (q) => q.queue_item_id,
          (q, i) =>
            html`<li class="${i === cur ? 'cur' : i < cur ? 'played' : ''} ${this._dragId === q.queue_item_id ? 'drag' : ''}">
              ${i > cur
                ? html`<button
                    class="grip"
                    aria-label=${this._t('drag')}
                    @pointerdown=${(e: PointerEvent) => this._dragStart(e, q.queue_item_id)}
                    @pointermove=${(e: PointerEvent) => this._dragMove(e)}
                    @pointerup=${() => this._dragEnd()}
                    @pointercancel=${() => this._dragEnd()}
                  >
                    ${icon('grip', 20)}
                  </button>`
                : html`<span class="grip">${i === cur ? icon('eq', 18) : nothing}</span>`}
              ${dense ? nothing : this._cover(q.media_image || undefined, 18)}
              <button class="main" @click=${() => this._playQueueItem(q.queue_item_id)}>
                <b class="ell">${q.media_title}</b><span class="ell">${q.media_artist}</span>
              </button>
              ${i === cur
                ? html`<span class="gap"></span>`
                : html`<button class="ib sm dim" aria-label=${this._t('remove')} @click=${() => this._removeQueueItem(q.queue_item_id)}>
                    ${icon('x', 18)}
                  </button>`}
            </li>`,
        )}
      </ul>`;
  }

  private _listsPane(): TemplateResult {
    if (this._listsErr) {
      return html`<p class="msg">${this._t('lists_error')}<button @click=${() => this._loadLists(true)}>${this._t('retry')}</button></p>`;
    }
    if (!this._lists) return html`<p class="msg">${this._t('loading')}</p>`;
    const hidden = this._config?.hidden_playlists ?? [];
    const lists = this._lists.filter((p) => !hidden.includes(p.uri));
    const head = html`<div class="ph">
      <span>${this._t('tab_lists')}</span>
      <button class="ib sm dim" aria-label=${this._t('retry')} @click=${() => this._loadLists(true)}>${icon('refresh', 18)}</button>
    </div>`;
    if (!lists.length) return html`${head}<p class="msg">${this._t('lists_empty')}</p>`;
    if (this._layout === 'compact') {
      return html`${head}
        <ul class="pl">
          ${lists.map(
            (p) =>
              html`<li>
                <button @click=${() => this._playPlaylist(p)}>
                  ${this._cover(p.image, 18)}<span class="nm ell">${p.name}</span>${icon('play', 18)}
                </button>
              </li>`,
          )}
        </ul>`;
    }
    const classic = this._layout === 'classic';
    return html`${head}
      <div class="grid ${classic ? 'c3' : 'c2'}">
        ${lists.map(
          (p) =>
            html`<button @click=${() => this._playPlaylist(p)}>
              ${this._cover(p.image, classic ? 28 : 40)}<span class="clamp2">${p.name}</span>
            </button>`,
        )}
      </div>`;
  }

  private _stateText(p: HassEntity): string {
    const key = (['playing', 'paused', 'idle', 'off', 'unavailable'] as const).find((s) => s === p.state) ?? 'idle';
    const parts = [this._t(key)];
    if (p.state === 'playing' && p.attributes.media_title) parts.push(p.attributes.media_title);
    const members = p.attributes.group_members?.length ?? 0;
    if (members > 1) parts.unshift(this._t('group_of', { n: members }));
    return parts.join(' · ');
  }

  private _speakersPane(): TemplateResult {
    const players = massPlayers(this.hass!, this._config?.hidden_players);
    const withVolume = this._layout === 'cover';
    return html`<div class="ph"><span>${this._t('tab_spk')}</span></div>
      <ul class="sp ${this._layout === 'compact' ? 'dense' : ''}">
        ${players.map((p) => {
          const on = p.entity_id === this._player;
          const v = on ? this._volume(p) : Math.round((p.attributes.volume_level ?? 0) * 100);
          return html`<li class=${on ? 'on' : ''}>
            <button
              class="prow"
              aria-pressed=${on ? 'true' : 'false'}
              ?disabled=${p.state === 'unavailable'}
              @click=${() => this._selectPlayer(p.entity_id)}
            >
              <span class="ico">${icon(this._kind(p), 20)}</span>
              <span class="nm"><b class="ell">${playerName(p)}</b><span class="ell">${this._stateText(p)}</span></span>
              <span class="radio"></span>
            </button>
            ${withVolume && p.state !== 'unavailable'
              ? html`<div class="pv">
                  ${icon('vol', 18)}
                  ${this._range(v, 'thin', `${this._t('volume')}: ${playerName(p)}`, (n) =>
                    on ? this._setVolume(n) : void this._mp('volume_set', { volume_level: n / 100 }, p.entity_id),
                  )}
                  <span class="val">${v}%</span>
                </div>`
              : nothing}
          </li>`;
        })}
      </ul>`;
  }

  // ---------- render ----------

  protected render(): TemplateResult | typeof nothing {
    if (!this._config || !this.hass) return nothing;
    const st = this._st;
    if (!st) {
      return html`<ha-card style="--deck-height:auto"><p class="msg">${this._t('no_entity', { e: this._player })}</p></ha-card>`;
    }
    const now = this._tab === 'now';
    const pane = now
      ? nothing
      : html`<div class="pane">
          ${this._tab === 'queue' ? this._queuePane() : this._tab === 'lists' ? this._listsPane() : this._speakersPane()}
        </div>`;
    const body =
      this._layout === 'classic'
        ? html`${now ? this._now(st) : html`${pane}${this._mini(st, 'bot')}`}${this._tabs()}`
        : this._layout === 'compact'
          ? html`${this._tabs()}${now ? this._now(st) : html`${this._mini(st, 'top')}${pane}`}`
          : html`${now ? this._now(st) : html`${this._mini(st, 'top')}${pane}`}${this._tabs()}`;
    return html`<ha-card class=${this._dragId ? 'dragging' : ''} style="--deck-height:${this._height}px">${body}</ha-card>`;
  }
}

if (!customElements.get('mass-deck-card')) customElements.define('mass-deck-card', MassDeckCard);

const w = window as unknown as { customCards?: Array<Record<string, unknown>> };
w.customCards = w.customCards ?? [];
if (!w.customCards.some((c) => c.type === 'mass-deck-card')) {
  w.customCards.push({
    type: 'mass-deck-card',
    name: 'Mass Deck',
    description: 'Music Assistant player: now playing, queue, playlists and speakers in one card.',
    preview: true,
  });
}
