// Thin wrappers around the Home Assistant actions the card uses.

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
}

export interface Hass {
  states: Record<string, HassEntity>;
  entities?: Record<string, { entity_id: string; device_id?: string | null; translation_key?: string | null }>;
  locale?: { language: string };
  language?: string;
  callService(domain: string, service: string, data?: Record<string, unknown>, target?: Record<string, unknown>): Promise<unknown>;
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  connection: {
    subscribeEvents(cb: (ev: { data: any }) => void, eventType: string): Promise<() => void>;
  };
}

export type Layout = 'classic' | 'compact' | 'cover';

export interface CardConfig {
  type: string;
  entity: string;
  layout?: Layout;
  volume_step?: number;
  height?: number;
  hidden_playlists?: string[];
  hidden_players?: string[];
}

export interface QueueItem {
  queue_item_id: string;
  media_title: string;
  media_artist: string;
  media_album_name?: string;
  media_content_id: string;
  media_image?: string;
  favorite?: boolean;
}

export interface Playlist {
  uri: string;
  name: string;
  image?: string;
}

/** Event fired by the mass_queue integration when a queue changes. */
export const MASS_EVENT = 'mass_music_assistant';

const callWithResponse = async <T>(
  hass: Hass,
  domain: string,
  service: string,
  data: Record<string, unknown>,
  target?: Record<string, unknown>,
): Promise<T> => {
  const r = await hass.callWS<{ response: T }>({
    type: 'call_service',
    domain,
    service,
    service_data: data,
    target,
    return_response: true,
  });
  return r.response;
};

export const fetchQueue = async (hass: Hass, entity: string): Promise<QueueItem[]> => {
  const r = await callWithResponse<Record<string, QueueItem[]>>(hass, 'mass_queue', 'get_queue_items', {
    entity,
    limit_before: 3,
    limit_after: 100,
  });
  return r?.[entity] ?? [];
};

const entryIds = new Map<string, string>();

/** Config entry of the Music Assistant integration that owns this player. */
const massEntryId = async (hass: Hass, entity: string): Promise<string> => {
  const cached = entryIds.get(entity);
  if (cached) return cached;
  const reg = await hass.callWS<{ config_entry_id: string }>({ type: 'config/entity_registry/get', entity_id: entity });
  entryIds.set(entity, reg.config_entry_id);
  return reg.config_entry_id;
};

export const fetchPlaylists = async (hass: Hass, entity: string): Promise<Playlist[]> => {
  const r = await callWithResponse<{ items: Array<{ uri: string; name: string; image?: unknown }> }>(
    hass,
    'music_assistant',
    'get_library',
    { config_entry_id: await massEntryId(hass, entity), media_type: 'playlist', limit: 500, order_by: 'name' },
  );
  return (r?.items ?? []).map((p) => ({
    uri: p.uri,
    name: p.name,
    // Only absolute URLs can be shown; provider-internal paths cannot.
    image: typeof p.image === 'string' && /^https?:\/\//.test(p.image) ? p.image : undefined,
  }));
};

/** All Music Assistant players known to Home Assistant, sorted by name. */
export const massPlayers = (hass: Hass, hidden: string[] = []): HassEntity[] =>
  Object.values(hass.states)
    .filter(
      (s) =>
        s.entity_id.startsWith('media_player.') &&
        s.attributes.mass_player_type !== undefined &&
        !hidden.includes(s.entity_id),
    )
    .sort((a, b) => playerName(a).localeCompare(playerName(b)));

export const playerName = (s: HassEntity): string => s.attributes.friendly_name ?? s.entity_id;
