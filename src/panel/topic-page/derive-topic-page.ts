import { computeDomain } from "../ha/common/entity/compute_domain";
import type { HassEntityState as HassEntity } from "home-assistant-js-websocket";
import type { TopicPage } from "../config/hub-config";
import { offeredSize } from "../cards/card-sizes";
import {
  cardFor,
  isAbsentMediaPlayer,
  type CardType,
  type PageCard,
  type Registries,
} from "../room-view/derive-room-view";

/** Shown for a free Themenseite without an icon of its own. */
export const DEFAULT_TOPIC_ICON = "mdi:view-dashboard-outline";

export interface TopicPageSection {
  id: string;
  title: string;
  /** The cards that can be shown, in the stored order. */
  cards: PageCard[];
}

export interface TopicPageView {
  id: string;
  title: string;
  icon: string;
  /** Every section in the stored order, also those without cards. */
  sections: TopicPageSection[];
}

/**
 * The card an entity gets on a free Themenseite (spec section 5): the card
 * of its domain, as in a Raumansicht, and the Wetter-Card, which no
 * Raumansicht shows. Arbitrary Home Assistant cards there are not.
 */
export function topicCardFor(entityId: string, stateObj: HassEntity | undefined): CardType | undefined {
  if (computeDomain(entityId) === "weather") return "weather";
  return cardFor(entityId, stateObj)?.card;
}

/**
 * A free Themenseite as it shows: the stored sections with the cards of
 * their entities. Entities that are gone, whose domain has no card, or
 * media players that are unavailable, are left out, as in a Raumansicht.
 * A stored size the card does not offer is left out. Every card counts as
 * added by hand, so ✕ takes it off the page.
 */
export function deriveTopicPage(registries: Pick<Registries, "entities" | "states">, page: TopicPage): TopicPageView {
  return {
    id: page.id,
    title: page.title,
    icon: page.icon || DEFAULT_TOPIC_ICON,
    sections: (page.sections ?? []).map((section) => ({
      id: section.id,
      title: section.title,
      cards: (section.items ?? []).flatMap((item): PageCard[] => {
        const stateObj = registries.states.get(item.entity);
        if (!registries.entities[item.entity] && !stateObj) return [];
        if (isAbsentMediaPlayer(item.entity, stateObj)) return [];
        const card = topicCardFor(item.entity, stateObj);
        if (!card) return [];
        return [
          {
            entity: item.entity,
            card,
            ...(offeredSize(card, item.size) ? { size: item.size } : {}),
            ...(item.name ? { name: item.name } : {}),
            ...(item.icon ? { icon: item.icon } : {}),
            added: true,
          },
        ];
      }),
    })),
  };
}

/** The entity ids a free Themenseite shows. */
export function topicEntities(view: TopicPageView): Set<string> {
  return new Set(view.sections.flatMap((section) => section.cards.map((card) => card.entity)));
}
