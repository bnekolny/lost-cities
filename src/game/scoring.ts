import {
  EXPEDITION_COLORS,
  OPTIONAL_COLOR,
  ROUND_IDS,
  type Expedition,
  type ExpeditionColor,
  type Game,
  type PlayerId,
  type RoundId,
  type Tableau,
} from './types';

export const EXPEDITION_COST = 20;
export const BONUS_POINTS = 20;
export const BONUS_CARD_COUNT = 8;

export interface ExpeditionScore {
  readonly started: boolean;
  readonly cardSum: number;
  readonly multiplier: number;
  readonly bonus: number;
  readonly total: number;
}

export function scoreExpedition({ wagers, cards }: Expedition): ExpeditionScore {
  const cardCount = wagers + cards.length;
  const started = cardCount > 0;
  const cardSum = cards.reduce<number>((sum, value) => sum + value, 0);
  const multiplier = wagers + 1;
  // Wager cards count towards the bonus, but the bonus itself is never multiplied.
  const bonus = cardCount >= BONUS_CARD_COUNT ? BONUS_POINTS : 0;
  const total = started ? (cardSum - EXPEDITION_COST) * multiplier + bonus : 0;

  return { started, cardSum, multiplier, bonus, total };
}

export function activeColors(sixthExpedition: boolean): readonly ExpeditionColor[] {
  return sixthExpedition
    ? EXPEDITION_COLORS
    : EXPEDITION_COLORS.filter((color) => color !== OPTIONAL_COLOR);
}

export function scoreTableau(
  tableau: Tableau,
  colors: readonly ExpeditionColor[],
): number {
  return colors.reduce((sum, color) => sum + scoreExpedition(tableau[color]).total, 0);
}

export function scoreRound(game: Game, round: RoundId, player: PlayerId): number {
  return scoreTableau(game.rounds[round][player], activeColors(game.sixthExpedition));
}

export function scoreGame(game: Game, player: PlayerId): number {
  return ROUND_IDS.reduce<number>(
    (sum, round) => sum + scoreRound(game, round, player),
    0,
  );
}
