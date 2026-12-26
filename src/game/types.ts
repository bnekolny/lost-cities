export const EXPEDITION_COLORS = [
  'yellow',
  'blue',
  'white',
  'green',
  'red',
  'purple',
] as const;
export type ExpeditionColor = (typeof EXPEDITION_COLORS)[number];

/** The colour that is only in play when the six-expedition option is on. */
export const OPTIONAL_COLOR: ExpeditionColor = 'purple';

export const CARD_VALUES = [2, 3, 4, 5, 6, 7, 8, 9, 10] as const;
export type CardValue = (typeof CARD_VALUES)[number];

export const WAGERS_PER_COLOR = 3;

export const PLAYER_IDS = [0, 1] as const;
export type PlayerId = (typeof PLAYER_IDS)[number];

export const ROUND_IDS = [0, 1, 2] as const;
export type RoundId = (typeof ROUND_IDS)[number];

/** The cards one player has laid down in one colour. */
export interface Expedition {
  readonly wagers: number;
  readonly cards: readonly CardValue[];
}

/** Everything one player has laid down in one round. */
export type Tableau = Readonly<Record<ExpeditionColor, Expedition>>;

export type Pair<T> = readonly [T, T];
export type Round = Pair<Tableau>;

export interface Game {
  readonly names: Pair<string>;
  readonly sixthExpedition: boolean;
  readonly rounds: readonly [Round, Round, Round];
}

export function opponentOf(player: PlayerId): PlayerId {
  return player === 0 ? 1 : 0;
}
