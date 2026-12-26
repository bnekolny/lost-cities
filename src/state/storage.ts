import {
  CARD_VALUES,
  EXPEDITION_COLORS,
  PLAYER_IDS,
  ROUND_IDS,
  WAGERS_PER_COLOR,
} from '../game/types';
import { INITIAL_STATE, type AppState } from './gameReducer';

export const STORAGE_KEY = 'lost-cities-scorer:v1';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isTupleOf(
  value: unknown,
  length: number,
  isItem: (item: unknown) => boolean,
): value is unknown[] {
  return Array.isArray(value) && value.length === length && value.every(isItem);
}

function isOneOf(options: readonly unknown[], value: unknown): boolean {
  return options.includes(value);
}

function isExpedition(value: unknown): boolean {
  if (!isRecord(value)) return false;
  const { wagers, cards } = value;
  return (
    Number.isInteger(wagers) &&
    Number(wagers) >= 0 &&
    Number(wagers) <= WAGERS_PER_COLOR &&
    Array.isArray(cards) &&
    new Set(cards).size === cards.length &&
    cards.every((card) => isOneOf(CARD_VALUES, card))
  );
}

function isTableau(value: unknown): boolean {
  return (
    isRecord(value) && EXPEDITION_COLORS.every((color) => isExpedition(value[color]))
  );
}

function isRound(value: unknown): boolean {
  return isTupleOf(value, PLAYER_IDS.length, isTableau);
}

function isAppState(value: unknown): value is AppState {
  if (!isRecord(value) || !isRecord(value.game)) return false;
  const { names, sixthExpedition, rounds } = value.game;
  return (
    isOneOf(ROUND_IDS, value.activeRound) &&
    isOneOf(PLAYER_IDS, value.activePlayer) &&
    isTupleOf(names, PLAYER_IDS.length, (name) => typeof name === 'string') &&
    typeof sixthExpedition === 'boolean' &&
    isTupleOf(rounds, ROUND_IDS.length, isRound)
  );
}

/** Restores the saved game, or starts fresh if it is missing or unreadable. */
export function loadState(): AppState {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    return isAppState(saved) ? saved : INITIAL_STATE;
  } catch {
    return INITIAL_STATE;
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be full or blocked; scoring still works for this visit.
  }
}
