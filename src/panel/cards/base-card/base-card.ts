import { LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { consumeEntityState } from "@home-assistant/frontend-sdk/lit";
import type { HassEntity } from "home-assistant-js-websocket";
import { HomeAssistant } from "../../ha";

export interface HdCardConfig {
  entity: string;
  name?: string;
  icon?: string;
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
    return this.config.name || this.entity?.attributes.friendly_name || this.config.entity;
  }
}
