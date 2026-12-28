import { LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { consumeEntityState } from "@home-assistant/frontend-sdk/lit";
import type { HassEntity } from "home-assistant-js-websocket";
import { HomeAssistant, UNAVAILABLE } from "../../ha";
import { setupLocalize } from "../../localize";
import { stateIcon } from "../../state-icon";
import type { CardSize } from "../../config/hub-config";

export interface HdCardConfig {
  entity: string;
  name?: string;
  icon?: string;
  /** The cells the card has in its section; without one it has as much room as it needs, as in a modal. */
  size?: CardSize;
}

/**
 * Base of all cards: holds the config and keeps the entity's state up to
 * date through the frontend SDK. `hass` is only used for actions and the
 * user's language.
 */
export abstract class HdBaseCard<
  T extends HdCardConfig = HdCardConfig,
  E extends HassEntity = HassEntity,
> extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @property({ attribute: false }) public config!: T;

  @state()
  @consumeEntityState({ entityIdPath: ["config", "entity"] })
  protected stateObj?: HassEntity | null;

  setConfig(config: T): void {
    if (!config.entity) {
      throw new Error("Entity must be specified");
    }

    this.config = config;
  }

  protected get entity(): E | undefined {
    return (this.stateObj ?? undefined) as E | undefined;
  }

  protected get displayName(): string {
    return (
      this.config.name ||
      this.entity?.attributes.friendly_name ||
      this.hass?.entities?.[this.config.entity]?.name ||
      this.config.entity
    );
  }

  /** The icon set for this card, otherwise the entity's state icon. */
  protected get icon(): string {
    return (
      this.config.icon ||
      stateIcon(this.config.entity, this.stateObj, this.hass?.entities?.[this.config.entity]?.icon)
    );
  }

  /**
   * Unavailable, or HA has no state for the entity: the card is greyed out.
   * While the states are still loading (`null`), it is not.
   */
  protected get unavailable(): boolean {
    return this.stateObj === undefined || this.stateObj?.state === UNAVAILABLE;
  }

  /** The state as Home Assistant words it, in the user's language. */
  protected get stateText(): string {
    if (this.stateObj === null) return "";
    if (!this.stateObj) return setupLocalize(this.hass)("state.unavailable");
    return this.hass.formatEntityState(this.stateObj);
  }
}
