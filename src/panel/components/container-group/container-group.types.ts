export type ContainerGroupConfig = {
  heading?: string;
  columns?: number;
  rows?: number;
  cards: Array<{
    column_span?: number;
    row_span?: number;
  }>;
};
