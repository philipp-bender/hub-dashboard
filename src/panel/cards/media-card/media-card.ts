import { html, css, nothing, CSSResultGroup, TemplateResult } from "lit";
import { customElement, query } from "lit/decorators.js";
import {
  getEntityPicture,
  MEDIA_PLAYER_SUPPORT_NEXT_TRACK,
  MEDIA_PLAYER_SUPPORT_PAUSE,
  MEDIA_PLAYER_SUPPORT_PREVIOUS_TRACK,
  MEDIA_PLAYER_SUPPORT_SELECT_SOURCE,
  MEDIA_PLAYER_SUPPORT_STOP,
  MEDIA_PLAYER_SUPPORT_TURN_ON,
  MEDIA_PLAYER_SUPPORT_VOLUME_SET,
  MediaPlayerEntity,
  supportsFeature,
} from "../../ha";
import { HdBaseCard } from "../base-card/base-card";
import { setupLocalize } from "../../localize";
import { roundButtonStyles } from "../../styles/index";
import type { HdModal } from "../../shared/modal/modal";
import "../../shared/base-action-card/base-action-card";
import "../../shared/base-button-card/base-button-card";
import "../../shared/modal/modal";
import "../../shared/progress-overlay/progress-overlay";
import "../../shared/slider-input/slider-input";

/** States in which a player is switched off: a tap turns it on, where it can. */
const OFF_STATES = ["off", "standby"];

/**
 * Card of a media player (spec section 8). It shows title and artist with the
 * cover behind them. A tap plays or pauses, dragging sets the volume; the
 * modal has previous, next, volume and the source, where the player has them.
 * Unavailable players get no card at all (spec section 3).
 */
@customElement("hd-media-card")
export class HdMediaCard extends HdBaseCard<{ entity: string; name?: string; icon?: string }, MediaPlayerEntity> {
  @query("hd-modal") private _modal?: HdModal;

  private supports(feature: number): boolean {
    return !!this.entity && supportsFeature(this.entity, feature);
  }

  private get isPlaying(): boolean {
    return this.entity?.state === "playing";
  }

  private get isOff(): boolean {
    return OFF_STATES.includes(this.entity?.state ?? "");
  }

  /** The volume in percent, if the player reports one. */
  private get volume(): number | undefined {
    const level = this.entity?.attributes.volume_level;
    return typeof level === "number" ? Math.round(level * 100) : undefined;
  }

  /** Dragging sets the volume: only while the player is on and can set it. */
  private get dragsVolume(): boolean {
    return !this.isOff && !this.unavailable && this.supports(MEDIA_PLAYER_SUPPORT_VOLUME_SET);
  }

  private get mediaTitle(): string | undefined {
    return this.entity?.attributes.media_title || this.entity?.attributes.app_name || undefined;
  }

  private get artist(): string | undefined {
    const { media_artist, media_series_title } = this.entity?.attributes ?? {};
    return media_artist || media_series_title || undefined;
  }

  /** The cover, while something plays or pauses. */
  private get cover(): string {
    if (!this.entity || this.isOff) return "";
    return getEntityPicture(this.entity) ?? "";
  }

  private callMediaPlayer(service: string, data: Record<string, unknown> = {}): void {
    this.hass.callService("media_player", service, { entity_id: this.config.entity, ...data });
  }

  /**
   * Plays or pauses; a player that is off is turned on. Each call names the
   * service for the state it sees, so a second click event on the same tap
   * changes nothing.
   */
  private playPause(): void {
    if (this.isOff) {
      if (this.supports(MEDIA_PLAYER_SUPPORT_TURN_ON)) this.callMediaPlayer("turn_on");
      return;
    }
    if (this.isPlaying) {
      this.callMediaPlayer(
        this.supports(MEDIA_PLAYER_SUPPORT_PAUSE) || !this.supports(MEDIA_PLAYER_SUPPORT_STOP)
          ? "media_pause"
          : "media_stop",
      );
    } else {
      this.callMediaPlayer("media_play");
    }
  }

  private handleCardClick(): void {
    // With the volume overlay, its own click handler plays and pauses.
    if (!this.dragsVolume) this.playPause();
  }

  private setVolume(percent: number): void {
    this.callMediaPlayer("volume_set", { volume_level: Math.min(Math.max(percent, 0), 100) / 100 });
  }

  private openModal(): void {
    this._modal?.showModal();
  }

  /** Statuszeile: the title, otherwise the state as HA words it. */
  private get subline(): string {
    if (this.unavailable || this.isOff) return this.stateText;
    return this.mediaTitle ?? this.stateText;
  }

  private renderControls(): TemplateResult {
    const localize = setupLocalize(this.hass);
    const button = (icon: string, label: string, onClick: () => void) =>
      html`<button class="round-button" title=${label} aria-label=${label} @click=${onClick}>
        <ha-icon .icon=${icon}></ha-icon>
      </button>`;
    return html`<div class="media-modal__controls">
      ${this.supports(MEDIA_PLAYER_SUPPORT_PREVIOUS_TRACK)
        ? button("mdi:skip-previous", localize("card.media.previous"), () =>
            this.callMediaPlayer("media_previous_track"),
          )
        : nothing}
      ${this.isPlaying
        ? button("mdi:pause", localize("card.media.pause"), () => this.playPause())
        : button("mdi:play", localize("card.media.play"), () => this.playPause())}
      ${this.supports(MEDIA_PLAYER_SUPPORT_NEXT_TRACK)
        ? button("mdi:skip-next", localize("card.media.next"), () => this.callMediaPlayer("media_next_track"))
        : nothing}
    </div>`;
  }

  private renderSources(): TemplateResult | typeof nothing {
    const sources = this.entity?.attributes.source_list;
    if (!this.supports(MEDIA_PLAYER_SUPPORT_SELECT_SOURCE) || !sources?.length) return nothing;
    const localize = setupLocalize(this.hass);
    const current = this.entity?.attributes.source;
    return html`<div class="media-modal__item">
      <div class="media-modal__label">${localize("card.media.source")}</div>
      <div class="media-modal__sources">
        ${sources.map(
          (source) =>
            html`<hd-base-button-card
              wide
              icon=${source === current ? "mdi:radiobox-marked" : "mdi:radiobox-blank"}
              label=${source}
              @click=${() => this.callMediaPlayer("select_source", { source })}
            ></hd-base-button-card>`,
        )}
      </div>
    </div>`;
  }

  private renderModalContent(): TemplateResult {
    const localize = setupLocalize(this.hass);
    const cover = this.cover;
    const volume = this.volume;
    return html`<div class="media-modal">
      <div class="media-modal__now-playing">
        ${cover
          ? html`<img class="media-modal__cover" src=${cover} alt="" />`
          : html`<ha-icon class="media-modal__icon" .icon=${this.icon}></ha-icon>`}
        <p class="media-modal__title">${this.subline}</p>
        ${this.artist && !this.isOff ? html`<p class="media-modal__artist">${this.artist}</p>` : nothing}
      </div>
      ${this.isOff ? nothing : this.renderControls()}
      ${this.dragsVolume
        ? html`<div class="media-modal__item">
            <div class="media-modal__label">${localize("card.media.volume")}</div>
            <hd-slider-input
              .value=${volume ?? 0}
              .min=${0}
              .max=${100}
              .size=${360}
              @drag-end=${(event: CustomEvent<number>) => this.setVolume(event.detail)}
            ></hd-slider-input>
          </div>`
        : nothing}
      ${this.renderSources()}
    </div>`;
  }

  protected render(): TemplateResult {
    if (!this.hass || !this.config) {
      return html``;
    }

    const localize = setupLocalize(this.hass);
    const name = this.displayName;

    return html`
      <hd-base-action-card
        class="media-card"
        @click=${this.handleCardClick}
        @chevron-click=${this.openModal}
        .active=${this.isPlaying}
        .unavailable=${this.unavailable}
        .icon=${this.icon}
        .label=${name}
        .subline=${this.subline}
        .text=${this.isOff ? "" : (this.artist ?? "")}
        .image=${this.cover}
        .chevron=${true}
        .chevronLabel=${localize("edit.more_info")}
      >
        ${this.dragsVolume
          ? html`<hd-progress-overlay
              slot="overlay"
              .progress=${this.volume ?? 0}
              @update=${(event: CustomEvent<number | null>) => {
                if (event.detail !== null) this.setVolume(event.detail);
              }}
              @click=${this.playPause}
            ></hd-progress-overlay>`
          : nothing}
      </hd-base-action-card>

      <hd-modal .title=${name} .hass=${this.hass}>${this.renderModalContent()}</hd-modal>
    `;
  }

  static styles: CSSResultGroup = [
    roundButtonStyles,
    css`
      .media-card {
        --base-action-card-active-background: #ffd300;
        --base-action-card-active-color: #17161c;
      }

      .media-modal {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 24px;
        width: 100%;
        max-width: 360px;
        text-align: center;
      }
      .media-modal__now-playing {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
      }
      .media-modal__cover {
        width: 200px;
        height: 200px;
        object-fit: cover;
        border-radius: 24px;
      }
      .media-modal__icon {
        --mdc-icon-size: 64px;
        width: 64px;
        height: 64px;
      }
      .media-modal__title,
      .media-modal__artist {
        margin: 0;
      }
      .media-modal__title {
        font-size: 1.25rem;
      }
      .media-modal__artist {
        opacity: 0.7;
      }
      .media-modal__controls {
        display: flex;
        gap: 16px;
      }
      .media-modal__item {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 100%;
        text-align: left;
      }
      .media-modal__sources {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-media-card": HdMediaCard;
  }
}
