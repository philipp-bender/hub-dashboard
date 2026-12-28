import { HassEntityAttributeBase, HassEntityBase } from "home-assistant-js-websocket";

/** MediaPlayerEntityFeature: the features the Medien card uses. */
export const MEDIA_PLAYER_SUPPORT_PAUSE = 1;
export const MEDIA_PLAYER_SUPPORT_VOLUME_SET = 4;
export const MEDIA_PLAYER_SUPPORT_PREVIOUS_TRACK = 16;
export const MEDIA_PLAYER_SUPPORT_NEXT_TRACK = 32;
export const MEDIA_PLAYER_SUPPORT_TURN_ON = 128;
export const MEDIA_PLAYER_SUPPORT_SELECT_SOURCE = 2048;
export const MEDIA_PLAYER_SUPPORT_STOP = 4096;
export const MEDIA_PLAYER_SUPPORT_PLAY = 16384;

interface MediaPlayerEntityAttributes extends HassEntityAttributeBase {
  media_title?: string;
  media_artist?: string;
  media_series_title?: string;
  app_name?: string;
  /** Between 0 and 1. */
  volume_level?: number;
  is_volume_muted?: boolean;
  source?: string;
  source_list?: string[];
  entity_picture_local?: string;
}

export interface MediaPlayerEntity extends HassEntityBase {
  attributes: MediaPlayerEntityAttributes;
}
