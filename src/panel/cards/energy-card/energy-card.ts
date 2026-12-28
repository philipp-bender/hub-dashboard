import { LitElement, css, html, nothing, svg, PropertyValues } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { consumeEntityStates } from "@home-assistant/frontend-sdk/lit";
import type { HassEntity } from "home-assistant-js-websocket";
import { fetchEnergyToday, type HomeAssistant } from "../../ha";
import { setupLocalize, type LocalizeFunc } from "../../localize";
import {
  energyStatistics,
  flowDirection,
  formatEnergy,
  formatPower,
  livePower,
  powerSensorIds,
  powerSensors,
  statisticIds,
  todayEnergy,
  type EnergyPreferences,
  type EnergyStatistics,
  type LivePower,
  type PowerNode,
  type PowerSensors,
  type TodayEnergy,
} from "../../energy/energy";

/** How often today's figures are asked for again; HA compiles its statistics every 5 minutes. */
const TODAY_REFRESH = 5 * 60 * 1000;

/** Size of the flow graphic in its own units; the places sit in it by percent of these. */
const FLOW_WIDTH = 100;
const FLOW_HEIGHT = 72;

/** Where each place sits in the flow graphic: the sun above the home, grid and battery beside it. */
const POSITIONS: Record<PowerNode, { x: number; y: number }> = {
  solar: { x: 50, y: 17 },
  grid: { x: 16, y: 55 },
  home: { x: 50, y: 55 },
  battery: { x: 84, y: 55 },
};

const ICONS: Record<PowerNode, string> = {
  grid: "mdi:transmission-tower",
  solar: "mdi:solar-power-variant",
  battery: "mdi:home-battery",
  home: "mdi:home",
};

/** Radius of a place in the flow graphic, so the lines stop at its edge. */
const NODE_RADIUS = 13;

type TodayFigure = keyof TodayEnergy;

const TODAY_ICONS: Record<TodayFigure, string> = {
  fromGrid: "mdi:transmission-tower-import",
  toGrid: "mdi:transmission-tower-export",
  solar: "mdi:solar-power-variant",
  consumption: "mdi:home-lightning-bolt",
};

/**
 * The Energie-Card (spec section 8), the content of the Energie-
 * Themenseite: live, the power of grid, solar, battery and home in W with a
 * simple flow graphic; and today's energy in kWh drawn from the grid, fed
 * into it, produced by the sun and used by the home. Everything comes from
 * the HA energy settings: the power sensors they name, and the statistics
 * of their meters since midnight. No charts and no consumption per device.
 */
@customElement("hd-energy-card")
export class HdEnergyCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) public prefs?: EnergyPreferences;

  /** Which places the energy settings have; the home is always there. */
  private _nodes = new Set<PowerNode>(["home"]);
  private _sensors?: PowerSensors;
  private _statistics?: EnergyStatistics;

  /** Every power sensor, for the states below. */
  @state() private _powerIds: string[] = [];

  @state()
  @consumeEntityStates({ entityIdPath: ["_powerIds"] })
  private _power?: Record<string, HassEntity> | null;

  @state() private _today: TodayEnergy = {};

  private _refresh?: ReturnType<typeof setInterval>;

  public connectedCallback() {
    super.connectedCallback();
    this._refresh = setInterval(() => this._fetchToday(), TODAY_REFRESH);
    if (this._statistics) this._fetchToday();
  }

  public disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._refresh);
  }

  protected willUpdate(changed: PropertyValues<this>) {
    super.willUpdate(changed);
    if (changed.has("prefs")) {
      const prefs = this.prefs ?? { energy_sources: [] };
      this._nodes = new Set<PowerNode>(["home"]);
      for (const source of prefs.energy_sources) {
        if (source.type === "grid" || source.type === "solar" || source.type === "battery") {
          this._nodes.add(source.type);
        }
      }
      this._sensors = powerSensors(prefs);
      this._powerIds = powerSensorIds(this._sensors);
      this._statistics = energyStatistics(prefs);
      this._today = {};
    }
  }

  protected updated(changed: PropertyValues<this>) {
    super.updated(changed);
    if (changed.has("prefs") || (changed.has("hass") && !changed.get("hass"))) this._fetchToday();
  }

  /** Asks HA for today's change of every meter; one that fails leaves its figures unknown. */
  private async _fetchToday() {
    const hass = this.hass;
    const statistics = this._statistics;
    if (!hass || !statistics || !this.isConnected) return;
    const ids = statisticIds(statistics);
    const results = await Promise.allSettled(ids.map((id) => fetchEnergyToday(hass, id)));
    if (statistics !== this._statistics) return;
    const changes: Record<string, number | null> = {};
    results.forEach((result, index) => {
      if (result.status === "fulfilled") changes[ids[index]] = result.value;
    });
    this._today = todayEnergy(statistics, changes);
  }

  protected render() {
    const localize = setupLocalize(this.hass);
    const power = this._sensors && this._power ? livePower(this._sensors, this._power) : {};
    return html`
      <section class="block block--now">
        <h3>${localize("energy.now")}</h3>
        <div class="flow">${this.renderFlow(power, localize)}</div>
      </section>
      <section class="block">
        <h3>${localize("energy.today")}</h3>
        <div class="today">${this.renderToday(localize)}</div>
      </section>
    `;
  }

  private renderFlow(power: LivePower, localize: LocalizeFunc) {
    const sources = (["grid", "solar", "battery"] as const).filter((node) => this._nodes.has(node));
    const language = this.hass?.locale?.language;
    return html`
      <svg class="flow__lines" viewBox="0 0 ${FLOW_WIDTH} ${FLOW_HEIGHT}" aria-hidden="true">
        ${sources.map((node) => {
          const direction = flowDirection(power[node]);
          const from = POSITIONS[node];
          const to = POSITIONS.home;
          const length = Math.hypot(to.x - from.x, to.y - from.y);
          const ux = (to.x - from.x) / length;
          const uy = (to.y - from.y) / length;
          return svg`<line
            class="line line--${direction}"
            x1=${from.x + ux * NODE_RADIUS}
            y1=${from.y + uy * NODE_RADIUS}
            x2=${to.x - ux * NODE_RADIUS}
            y2=${to.y - uy * NODE_RADIUS}
          ></line>`;
        })}
      </svg>
      ${[...sources, "home" as const].map((node) => {
        const watts = power[node];
        const active = node === "home" ? (watts ?? 0) >= 1 : flowDirection(watts) !== "none";
        const position = POSITIONS[node];
        return html`<div
          class="node node--${node} ${active ? "node--active" : ""}"
          style="left: ${(position.x / FLOW_WIDTH) * 100}%; top: ${(position.y / FLOW_HEIGHT) * 100}%"
        >
          <ha-icon .icon=${ICONS[node]}></ha-icon>
          <span class="node__value">${watts === undefined ? "–" : formatPower(watts, language)}</span>
          <span class="node__label">${this.flowLabel(node, watts, localize)}</span>
        </div>`;
      })}
    `;
  }

  /** The name of the place, or for grid and battery which way the power goes. */
  private flowLabel(node: PowerNode, watts: number | undefined, localize: LocalizeFunc): string {
    const direction = flowDirection(watts);
    if (node === "grid" && direction !== "none") {
      return localize(direction === "to-home" ? "energy.grid_import" : "energy.grid_export");
    }
    if (node === "battery" && direction !== "none") {
      return localize(direction === "to-home" ? "energy.battery_discharging" : "energy.battery_charging");
    }
    return localize(`energy.${node}`);
  }

  private renderToday(localize: LocalizeFunc) {
    const statistics = this._statistics;
    if (!statistics) return nothing;
    const language = this.hass?.locale?.language;
    const figures: TodayFigure[] = [
      ...(statistics.fromGrid.length ? (["fromGrid"] as const) : []),
      ...(statistics.toGrid.length ? (["toGrid"] as const) : []),
      ...(statistics.solar.length ? (["solar"] as const) : []),
      "consumption",
    ];
    return figures.map((figure) => {
      const value = this._today[figure];
      return html`<div class="figure">
        <ha-icon .icon=${TODAY_ICONS[figure]}></ha-icon>
        <span class="figure__value">${value === undefined ? "–" : formatEnergy(value, language)}</span>
        <span class="figure__label">${localize(`energy.today_${figure}`)}</span>
      </div>`;
    });
  }

  static styles = css`
    :host {
      display: flex;
      gap: 40px;
      height: 100%;
      color: #fff;
    }

    .block {
      display: flex;
      flex-direction: column;
      min-height: 0;
    }

    /* Like the heading of a section. */
    h3 {
      display: flex;
      align-items: center;
      min-height: 52px;
      margin: 0;
      font-size: 1.25rem;
    }

    /* Fits the height of the page; the places sit in it by percent. */
    .flow {
      position: relative;
      flex: none;
      width: clamp(280px, calc((100vh - 260px) * 100 / 72), 480px);
      aspect-ratio: 100 / 72;
    }

    .flow__lines {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
    }

    .line {
      stroke: rgba(255, 255, 255, 0.2);
      stroke-width: 0.8;
      stroke-linecap: round;
    }

    .line--to-home,
    .line--from-home {
      stroke: #ffd300;
      stroke-dasharray: 2 3;
      animation: flow 1s linear infinite;
    }

    .line--from-home {
      animation-direction: reverse;
    }

    @keyframes flow {
      from {
        stroke-dashoffset: 5;
      }
      to {
        stroke-dashoffset: 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .line--to-home,
      .line--from-home {
        animation: none;
      }
    }

    .node {
      position: absolute;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      box-sizing: border-box;
      width: 26%;
      aspect-ratio: 1;
      padding: 4px;
      border-radius: 50%;
      background-color: #363640;
      transform: translate(-50%, -50%);
      text-align: center;
    }

    .node--active {
      box-shadow: inset 0 0 0 3px #ffd300;
    }

    .node--home.node--active {
      background-color: #ffd300;
      color: #17161c;
    }

    .node ha-icon {
      --mdc-icon-size: 28px;
    }

    .node__value {
      font-weight: bold;
      white-space: nowrap;
    }

    .node__label,
    .figure__label {
      font-size: 0.8rem;
      opacity: 0.7;
    }

    .today {
      display: grid;
      grid-template-columns: repeat(2, 160px);
      grid-auto-rows: 160px;
      gap: 12px;
    }

    .figure {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 16px;
      border-radius: 24px;
      background-color: #363640;
    }

    .figure ha-icon {
      --mdc-icon-size: 28px;
      color: #ffd300;
    }

    .figure__value {
      margin-top: auto;
      font-size: 1.4rem;
      font-weight: bold;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-energy-card": HdEnergyCard;
  }
}
