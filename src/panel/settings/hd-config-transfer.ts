import { LitElement, css, html, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import { version } from "../../../package.json";
import type { HomeAssistant } from "../ha";
import { setupLocalize } from "../localize";
import type { HubConfig } from "../config/hub-config";
import {
  exportFileName,
  formatImportSummary,
  importErrorText,
  importSummary,
  parseConfigFile,
  type ConfigFile,
} from "./config-file";

/** What the section asks or says, if anything. */
type Step =
  | { type: "confirm-import"; document: Record<string, unknown>; summary: string }
  | { type: "confirm-reset" }
  | { type: "error"; message: string };

/**
 * Export, import and reset of the configuration, with the installed version
 * (spec section 9). Import and reset ask first; an import names what the
 * file holds. The backend checks the file and migrates an older one, so the
 * panel only passes it on; the new configuration arrives through the
 * subscription like any other change.
 */
@customElement("hd-config-transfer")
export class HdConfigTransfer extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;

  @state() private _step?: Step;
  @state() private _busy = false;

  @query("input[type=file]") private _fileInput?: HTMLInputElement;

  /** Forgets a question or message, when the dialog closes. */
  public clear() {
    this._step = undefined;
  }

  private async _run(task: () => Promise<void>, errorText: (err: unknown) => string) {
    this._busy = true;
    try {
      await task();
    } catch (err) {
      console.warn("Hub Dashboard: configuration transfer failed", err);
      this._step = { type: "error", message: errorText(err) };
    } finally {
      this._busy = false;
    }
  }

  private _export() {
    const localize = setupLocalize(this.hass);
    this._step = undefined;
    this._run(
      async () => {
        const file = await this.hass!.callWS<ConfigFile>({ type: "hub_dashboard/config/export" });
        const url = URL.createObjectURL(new Blob([JSON.stringify(file, null, 2)], { type: "application/json" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = exportFileName(new Date());
        link.click();
        URL.revokeObjectURL(url);
      },
      () => localize("settings.export_error"),
    );
  }

  private _chooseFile() {
    this._step = undefined;
    this._fileInput?.click();
  }

  /** Reads the chosen file and lets the backend check it, without saving, to ask with a summary. */
  private async _fileChosen(ev: Event) {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    const localize = setupLocalize(this.hass);
    await this._run(
      async () => {
        const document = parseConfigFile(await file.text());
        if (!document) throw { code: "invalid_format" };
        const { config } = await this.hass!.callWS<{ config: Partial<HubConfig> }>({
          type: "hub_dashboard/config/import",
          document,
          dry_run: true,
        });
        this._step = {
          type: "confirm-import",
          document,
          summary: formatImportSummary(importSummary(config), localize),
        };
      },
      (err) => importErrorText(err, localize),
    );
  }

  private _import(document: Record<string, unknown>) {
    const localize = setupLocalize(this.hass);
    this._run(
      async () => {
        await this.hass!.callWS({ type: "hub_dashboard/config/import", document });
        this._step = undefined;
      },
      (err) => importErrorText(err, localize),
    );
  }

  private _reset() {
    const localize = setupLocalize(this.hass);
    this._run(
      async () => {
        await this.hass!.callWS({ type: "hub_dashboard/config/reset" });
        this._step = undefined;
      },
      () => localize("settings.reset_error"),
    );
  }

  private renderStep() {
    const localize = setupLocalize(this.hass);
    const step = this._step;
    if (!step) return nothing;
    if (step.type === "error") return html`<p class="message message--error" role="alert">${step.message}</p>`;
    const question =
      step.type === "confirm-import"
        ? localize("settings.confirm_import", { summary: step.summary })
        : localize("settings.confirm_reset");
    const confirm = step.type === "confirm-import" ? () => this._import(step.document) : () => this._reset();
    return html`<div class="question" role="alert">
      <p class="message">${question}</p>
      <div class="buttons">
        <button class="action action--danger" ?disabled=${this._busy} @click=${confirm}>
          ${localize(step.type === "confirm-import" ? "settings.import" : "settings.reset")}
        </button>
        <button class="action" ?disabled=${this._busy} @click=${() => (this._step = undefined)}>
          ${localize("settings.cancel")}
        </button>
      </div>
    </div>`;
  }

  protected render() {
    const localize = setupLocalize(this.hass);
    return html`<div class="buttons">
        <button class="action" ?disabled=${this._busy} @click=${this._export}>
          <ha-icon icon="mdi:download"></ha-icon>${localize("settings.export")}
        </button>
        <button class="action" ?disabled=${this._busy} @click=${this._chooseFile}>
          <ha-icon icon="mdi:upload"></ha-icon>${localize("settings.import")}
        </button>
        <button class="action" ?disabled=${this._busy} @click=${() => (this._step = { type: "confirm-reset" })}>
          <ha-icon icon="mdi:restore"></ha-icon>${localize("settings.reset")}
        </button>
      </div>
      <input type="file" accept="application/json,.json" hidden @change=${this._fileChosen} />
      ${this.renderStep()}
      <p class="version">${localize("settings.version", { version })}</p>`;
  }

  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .action {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 18px;
      border: 0;
      border-radius: 999px;
      background-color: #363640;
      color: #ffffff;
      font: inherit;
      cursor: pointer;
    }

    .action:hover:not(:disabled) {
      background-color: #4a4a57;
    }

    .action:disabled {
      opacity: 0.4;
      cursor: default;
    }

    .action ha-icon {
      --mdc-icon-size: 18px;
      width: 18px;
      height: 18px;
      color: #ffffff;
    }

    .action--danger {
      background-color: #e5484d;
      font-weight: bold;
    }

    .action--danger:hover:not(:disabled) {
      background-color: #f05a5f;
    }

    .question {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .message {
      margin: 0;
      font-weight: bold;
    }

    .message--error {
      color: #ff8a8d;
    }

    .version {
      margin: 0;
      font-size: 0.875rem;
      opacity: 0.6;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "hd-config-transfer": HdConfigTransfer;
  }
}
