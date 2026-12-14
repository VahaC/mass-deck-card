import { css } from 'lit';

export const styles = css`
  :host {
    display: block;
    --text: var(--primary-text-color, #e6e6e6);
    --sub: var(--secondary-text-color, #a3a3a3);
    --accent: var(--primary-color, #29b6f6);
    --on-accent: var(--text-primary-color, #fff);
    --card: var(--ha-card-background, var(--card-background-color, #1c1c1c));
    --line: var(--divider-color, rgba(127, 127, 127, 0.3));
    --ctl: color-mix(in srgb, var(--text) 9%, transparent);
    --track: color-mix(in srgb, var(--text) 20%, transparent);
    --tint: color-mix(in srgb, var(--accent) 16%, transparent);
  }
  * {
    box-sizing: border-box;
  }
  ha-card {
    height: var(--deck-height, 620px);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    position: relative;
    color: var(--text);
  }
  ha-card.dragging {
    user-select: none;
    -webkit-user-select: none;
  }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
  button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  p {
    margin: 0;
  }
  .msg {
    padding: 16px;
    font-size: 14px;
    line-height: 20px;
    color: var(--sub);
  }
  .msg button {
    display: block;
    margin-top: 8px;
    color: var(--accent);
    font-weight: 500;
    min-height: 44px;
  }

  /* ---------- shared controls ---------- */
  .ib {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    position: relative;
    touch-action: manipulation;
  }
  .ib:hover:not(:disabled) {
    background: var(--ctl);
  }
  .ib.dim {
    color: var(--sub);
  }
  .ib.act {
    color: var(--accent);
  }
  .ib.sm {
    width: 36px;
    height: 36px;
  }
  .ib .one {
    position: absolute;
    font-size: 9px;
    font-weight: 700;
    transform: translate(11px, -9px);
  }
  .cover {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    flex: none;
    overflow: hidden;
    background: var(--ctl);
    color: var(--sub);
  }
  .cover .img {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
  }
  .clamp2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    overflow-wrap: anywhere;
  }
  .ell {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 36px;
    padding: 0 12px 0 10px;
    border-radius: 18px;
    background: var(--ctl);
    font-size: 13px;
    font-weight: 500;
    min-width: 0;
    max-width: 100%;
  }
  .chip span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .chip svg {
    flex: none;
  }

  /* ---------- sliders ---------- */
  input[type='range'] {
    -webkit-appearance: none;
    appearance: none;
    background: transparent;
    height: 36px;
    margin: 0;
    flex: 1;
    min-width: 0;
    cursor: pointer;
    --h: 6px;
    --th: 16px;
  }
  input[type='range']::-webkit-slider-runnable-track {
    height: var(--h);
    border-radius: 99px;
    background: linear-gradient(to right, var(--accent) var(--v), var(--track) var(--v));
  }
  input[type='range']::-moz-range-track {
    height: var(--h);
    border-radius: 99px;
    background: linear-gradient(to right, var(--accent) var(--v), var(--track) var(--v));
  }
  input[type='range']::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: var(--th);
    height: var(--th);
    border-radius: 50%;
    background: var(--accent);
    border: 0;
    margin-top: calc((var(--h) - var(--th)) / 2);
  }
  input[type='range']::-moz-range-thumb {
    width: var(--th);
    height: var(--th);
    border-radius: 50%;
    background: var(--accent);
    border: 0;
  }
  input.thin {
    --h: 4px;
    --th: 12px;
    height: 20px;
  }
  input.thick {
    --h: 40px;
    --th: 0px;
    height: 40px;
  }

  .prog {
    display: flex;
    flex-direction: column;
  }
  .prog .times {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    color: var(--sub);
    font-variant-numeric: tabular-nums;
  }
  .prog.inline {
    flex-direction: row;
    align-items: center;
    gap: 10px;
    font-size: 12px;
    color: var(--sub);
    font-variant-numeric: tabular-nums;
  }

  /* ---------- transport ---------- */
  .tr {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .tr .play {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: var(--accent);
    color: var(--on-accent);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
  }
  .tr .skip {
    width: 52px;
    height: 52px;
  }
  .compact .tr .play {
    width: 56px;
    height: 56px;
  }

  /* ---------- volume ---------- */
  .vol {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .vol .val {
    width: 40px;
    text-align: right;
    font-size: 13px;
    color: var(--sub);
    font-variant-numeric: tabular-nums;
    flex: none;
  }
  .vol .sq {
    width: 48px;
    height: 40px;
    border-radius: 12px;
    background: var(--ctl);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    touch-action: manipulation;
  }
  .vol .sq:hover {
    background: var(--track);
  }
  .vol .thickwrap {
    position: relative;
    flex: 1;
    display: flex;
    min-width: 0;
    margin: 0 4px;
  }
  .vol .thickwrap .val {
    position: absolute;
    right: 12px;
    top: 0;
    line-height: 40px;
    color: var(--text);
    pointer-events: none;
    font-weight: 500;
  }
  .vol .stepper {
    display: flex;
    background: var(--ctl);
    border-radius: 22px;
    flex: none;
    margin-left: 6px;
  }
  .vol .stepper .ib:first-child {
    border-radius: 22px 0 0 22px;
  }
  .vol .stepper .ib + .ib {
    border-left: 1px solid var(--line);
    border-radius: 0 22px 22px 0;
  }

  /* ---------- tabs ---------- */
  .tabs {
    display: flex;
    flex: none;
    border-top: 1px solid var(--line);
  }
  .tabs button {
    flex: 1;
    min-width: 0;
    min-height: 56px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    font-size: 11px;
    font-weight: 500;
    color: var(--sub);
  }
  .tabs button .pill {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 28px;
    border-radius: 14px;
  }
  .tabs button.on {
    color: var(--text);
  }
  .tabs button.on .pill {
    background: var(--tint);
    color: var(--accent);
  }
  .tabs.icons button {
    min-height: 52px;
  }
  .tabs.icons button.on {
    color: var(--accent);
    box-shadow: inset 0 2px 0 var(--accent);
  }
  .tabs.text {
    border-top: 0;
    margin: 12px 12px 0;
    background: var(--ctl);
    border-radius: 10px;
    padding: 3px;
    gap: 2px;
  }
  .tabs.text button {
    min-height: 38px;
    border-radius: 8px;
    font-size: 12.5px;
    flex-direction: row;
  }
  .tabs.text button.on {
    background: var(--card);
    color: var(--accent);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  }

  /* ---------- now playing ---------- */
  .t1 {
    font-size: 18px;
    line-height: 24px;
    font-weight: 600;
  }
  .t2 {
    font-size: 14px;
    line-height: 20px;
    margin-top: 2px;
    color: var(--sub);
  }
  .now {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .now.classic {
    padding: 14px 18px;
  }
  .now.classic .hd {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }
  .now.classic .cover {
    width: 204px;
    height: 204px;
    border-radius: 16px;
    align-self: center;
  }
  .now.classic .meta {
    text-align: center;
  }
  .now.compact {
    padding: 14px 16px 16px;
  }
  .now.compact .head {
    display: flex;
    gap: 14px;
    align-items: flex-start;
  }
  .now.compact .cover {
    width: 108px;
    height: 108px;
    border-radius: 12px;
  }
  .now.compact .meta {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    height: 108px;
  }
  .now.compact .t1 {
    font-size: 17px;
    line-height: 22px;
  }
  .now.compact .dev {
    margin-top: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
  }
  .now.compact .tr {
    padding: 0 6px;
  }
  .now.cover-first {
    justify-content: flex-start;
  }
  .hero {
    position: relative;
    height: 292px;
    flex: none;
  }
  .hero .cover {
    position: absolute;
    inset: 0;
  }
  .hero .scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, var(--card) 0%, var(--card) 16%, transparent 72%);
  }
  .hero .topbar {
    position: absolute;
    left: 12px;
    right: 12px;
    top: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }
  .hero .chip,
  .hero .ib {
    background: rgba(0, 0, 0, 0.5);
    color: #fff;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }
  .hero .meta {
    position: absolute;
    left: 18px;
    right: 18px;
    bottom: 6px;
  }
  .hero .t1 {
    font-size: 20px;
    line-height: 26px;
  }
  .now.cover-first .rest {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 4px 18px 14px;
  }

  /* ---------- mini strip ---------- */
  .mini {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 8px 8px 12px;
    flex: none;
    border: 0 solid var(--line);
  }
  .mini.top {
    border-bottom-width: 1px;
  }
  .mini.bot {
    border-top-width: 1px;
  }
  .mini .cover {
    width: 40px;
    height: 40px;
    border-radius: 8px;
  }
  .mini .tx {
    flex: 1;
    min-width: 0;
    font-size: 13px;
    line-height: 18px;
  }
  .mini .tx b {
    display: block;
    font-weight: 600;
  }
  .mini .tx span {
    display: block;
    color: var(--sub);
  }

  /* ---------- panes ---------- */
  .pane {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 4px 8px 8px;
    scrollbar-width: thin;
  }
  .ph {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 8px 4px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--sub);
    min-height: 44px;
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .q li {
    display: flex;
    align-items: center;
    gap: 6px;
    border-radius: 10px;
    min-height: 56px;
    padding-right: 2px;
  }
  .q li.cur {
    background: var(--tint);
  }
  .q li.played {
    opacity: 0.5;
  }
  .q li.drag {
    background: var(--ctl);
    box-shadow: 0 0 0 1px var(--accent);
  }
  .q .grip {
    width: 36px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--sub);
    flex: none;
  }
  .q button.grip {
    cursor: grab;
    touch-action: none;
  }
  .q li.cur .grip {
    color: var(--accent);
  }
  .q .cover {
    width: 40px;
    height: 40px;
    border-radius: 6px;
  }
  .q .main {
    flex: 1;
    min-width: 0;
    text-align: left;
    font-size: 14px;
    line-height: 19px;
    padding: 8px 4px;
    display: block;
  }
  .q .main b {
    display: block;
    font-weight: 500;
  }
  .q .main span {
    display: block;
    font-size: 12.5px;
    color: var(--sub);
  }
  .q .gap {
    width: 36px;
    flex: none;
  }
  .q.dense li {
    min-height: 46px;
  }
  .q.dense .main {
    padding: 4px;
  }

  .grid {
    display: grid;
    gap: 12px;
    padding: 4px 8px 8px;
  }
  .grid.c3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .grid.c2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .grid button {
    text-align: left;
    font-size: 13px;
    line-height: 17px;
    display: block;
    min-width: 0;
  }
  .grid .cover {
    width: 100%;
    aspect-ratio: 1;
    border-radius: 10px;
    margin-bottom: 6px;
  }
  .pl li button {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    text-align: left;
    padding: 5px 8px;
    border-radius: 10px;
    min-height: 48px;
    font-size: 14px;
  }
  .pl li button:hover,
  .sp .prow:hover:not(:disabled),
  .grid button:hover .cover {
    background-color: var(--track);
  }
  .pl .cover {
    width: 40px;
    height: 40px;
    border-radius: 6px;
  }
  .pl .nm {
    flex: 1;
    min-width: 0;
  }

  .sp li {
    border-radius: 10px;
  }
  .sp li.on {
    background: var(--tint);
  }
  .sp .prow {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    text-align: left;
    padding: 6px 10px;
    min-height: 56px;
    border-radius: 10px;
  }
  .sp .ico {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: var(--ctl);
    display: flex;
    align-items: center;
    justify-content: center;
    flex: none;
  }
  .sp li.on .ico {
    background: var(--accent);
    color: var(--on-accent);
  }
  .sp .nm {
    flex: 1;
    min-width: 0;
    font-size: 14px;
    line-height: 19px;
  }
  .sp .nm b {
    display: block;
    font-weight: 500;
  }
  .sp .nm span {
    display: block;
    font-size: 12.5px;
    color: var(--sub);
  }
  .sp .radio {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 2px solid var(--sub);
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .sp li.on .radio {
    border-color: var(--accent);
  }
  .sp li.on .radio::after {
    content: '';
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--accent);
  }
  .sp .pv {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 12px 6px 58px;
    color: var(--sub);
  }
  .sp .pv .val {
    font-size: 12px;
    width: 34px;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  .sp.dense .prow {
    min-height: 48px;
    padding: 4px 10px;
  }
`;
