import { css } from "lit";

/** The round handles of the Bearbeitungsmodus on cards and section headings. */
export const editHandleStyles = css`
  .handle {
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    padding: 0;
    border: 0;
    border-radius: 999px;
    background-color: #17161c;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
    cursor: pointer;
  }

  .handle ha-icon {
    --mdc-icon-size: 18px;
    width: 18px;
    height: 18px;
    color: #ffffff;
  }

  .handle--inline {
    position: static;
  }

  .handle:disabled {
    opacity: 0.35;
    cursor: default;
  }

  .section-actions {
    display: flex;
    gap: 8px;
  }
`;

/** The dashed ＋ tile that adds something in the Bearbeitungsmodus. */
export const addTileStyles = css`
  .add-tile {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    grid-column: span 1;
    grid-row: span 1;
    padding: 0;
    border: 2px dashed #4a4a57;
    border-radius: 28px;
    background-color: transparent;
    color: #ffffff;
    font: inherit;
    cursor: pointer;
  }

  .add-tile:hover,
  .add-tile:focus-visible {
    border-color: #ffd300;
  }

  .add-tile ha-icon {
    --mdc-icon-size: 28px;
  }
`;
