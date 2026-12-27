import type { ConfigUpdate, HubConfig } from "./hub-config";

/** The websocket commands the configuration needs (spec section 11). */
export interface ConfigConnection {
  /** Calls `onConfig` with the current document, then with every change. Resolves to the unsubscribe function. */
  subscribe(onConfig: (config: HubConfig) => void): Promise<() => void>;
  /** Saves the whole document; rejects if `revision` is no longer the current one. */
  save(revision: number, config: HubConfig): Promise<{ revision: number }>;
}

/** The websocket commands, sent over Home Assistant's connection. */
export function websocketConnection(hass: {
  connection: {
    subscribeMessage<T>(callback: (message: T) => void, message: { type: string }): Promise<() => Promise<void>>;
  };
  callWS<T>(message: { type: string; [key: string]: unknown }): Promise<T>;
}): ConfigConnection {
  return {
    subscribe: (onConfig) =>
      hass.connection.subscribeMessage<{ config: HubConfig }>((message) => onConfig(message.config), {
        type: "hub_dashboard/config/subscribe",
      }),
    save: (revision, config) => hass.callWS({ type: "hub_dashboard/config/save", revision, config }),
  };
}

/**
 * Keeps the configuration in step with the backend.
 *
 * Changes show at once and are saved one after another, each based on the
 * revision the previous save returned. If a save fails, for example because
 * another device saved in the meantime, the local changes are dropped and
 * the backend's document is shown again.
 */
export class ConfigSync {
  private _shown?: HubConfig;
  private _received?: HubConfig;
  /** The revision the shown document is based on. */
  private _revision = 0;
  private _unsaved = false;
  private _saving = false;
  private _queue: Promise<void> = Promise.resolve();
  private _unsubscribe?: Promise<() => void>;

  constructor(
    private readonly _connection: ConfigConnection,
    private readonly _onChange: (config: HubConfig) => void,
  ) {}

  /** The document to show; `undefined` until the backend sent the first one. */
  public get config(): HubConfig | undefined {
    return this._shown;
  }

  /** A promise that settles once every change so far is saved or dropped. */
  public get settled(): Promise<void> {
    return this._queue;
  }

  /** Subscribes to the configuration; does nothing while already subscribed. */
  public connect(): void {
    if (this._unsubscribe) return;
    this._unsubscribe = this._connection.subscribe((config) => this._receive(config));
    this._unsubscribe.catch((err) => {
      console.error("Hub Dashboard: cannot load the configuration", err);
      this._unsubscribe = undefined;
    });
  }

  public disconnect(): void {
    this._unsubscribe?.then((unsubscribe) => unsubscribe()).catch(() => undefined);
    this._unsubscribe = undefined;
  }

  /** Applies a change and saves it. */
  public update(change: ConfigUpdate): void {
    if (!this._shown) return;
    const next = change(this._shown);
    if (next === this._shown) return;
    this._show(next);
    this._unsaved = true;
    this._queue = this._queue.then(() => this._save());
  }

  private _receive(config: HubConfig) {
    this._received = config;
    // While changes are on their way, an older document must not overwrite them.
    if (!this._unsaved && !this._saving) this._adoptReceived();
  }

  private _adoptReceived() {
    if (!this._received || this._received.revision < this._revision) return;
    this._revision = this._received.revision;
    this._show(this._received);
  }

  private async _save() {
    if (!this._unsaved) return;
    this._unsaved = false;
    this._saving = true;
    try {
      const { revision } = await this._connection.save(this._revision, this._shown!);
      this._revision = revision;
    } catch (err) {
      console.warn("Hub Dashboard: the change was not saved, showing the saved configuration again", err);
      this._unsaved = false;
      this._revision = this._received?.revision ?? this._revision;
      this._saving = false;
      if (this._received) this._show(this._received);
      return;
    }
    this._saving = false;
    // The backend may have pruned the document; show what it stored.
    if (!this._unsaved) this._adoptReceived();
  }

  private _show(config: HubConfig) {
    if (config === this._shown) return;
    this._shown = config;
    this._onChange(config);
  }
}
