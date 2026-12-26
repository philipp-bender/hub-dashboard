import { HdCardConfig } from "../base-card/base-card";

export type CoverCardConfig = HdCardConfig & {
  quick_action?: boolean;
  min_position?: number
};
