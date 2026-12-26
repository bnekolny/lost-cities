import type { Game, PlayerId } from './types';

/** Formats a score with a true minus sign, which lines up with digits. */
export function formatScore(score: number): string {
  return score < 0 ? `−${Math.abs(score)}` : String(score);
}

export function playerName(game: Game, player: PlayerId): string {
  return game.names[player].trim() || `Player ${player + 1}`;
}
