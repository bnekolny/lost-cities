import { describe, expect, it } from 'vitest';
import { scoreGame, scoreRound } from '../game/scoring';
import { INITIAL_STATE, gameReducer, type GameAction } from './gameReducer';

function play(...actions: GameAction[]) {
  return actions.reduce(gameReducer, INITIAL_STATE);
}

describe('gameReducer', () => {
  it('toggles a card on and off', () => {
    const toggle: GameAction = { type: 'cardToggled', color: 'red', value: 7 };
    expect(play(toggle).game.rounds[0][0].red.cards).toEqual([7]);
    expect(play(toggle, toggle).game.rounds[0][0].red.cards).toEqual([]);
  });

  it('does not let both players hold the same card in a round', () => {
    const toggle: GameAction = { type: 'cardToggled', color: 'red', value: 7 };
    const state = play(toggle, { type: 'playerSelected', player: 1 }, toggle);
    expect(state.game.rounds[0][1].red.cards).toEqual([]);
  });

  it('shares three wagers per color between the players', () => {
    const state = play(
      { type: 'wagersChanged', color: 'blue', wagers: 2 },
      { type: 'playerSelected', player: 1 },
      { type: 'wagersChanged', color: 'blue', wagers: 2 },
    );
    expect(state.game.rounds[0][1].blue.wagers).toBe(0);
  });

  it('keeps rounds separate and adds them up', () => {
    const { game } = play(
      { type: 'cardToggled', color: 'green', value: 10 },
      { type: 'roundSelected', round: 1 },
      { type: 'cardToggled', color: 'green', value: 10 },
      { type: 'roundSelected', round: 2 },
      { type: 'cardToggled', color: 'green', value: 5 },
    );
    expect([0, 1, 2].map((r) => scoreRound(game, r as 0 | 1 | 2, 0))).toEqual([
      -10, -10, -15,
    ]);
    expect(scoreGame(game, 0)).toBe(-35);
  });

  it('only scores the sixth expedition while it is in play', () => {
    const toggle: GameAction = { type: 'sixthExpeditionToggled' };
    const enabled = play(toggle, { type: 'cardToggled', color: 'purple', value: 5 });
    expect(scoreGame(enabled.game, 0)).toBe(-15);
    expect(scoreGame(gameReducer(enabled, toggle).game, 0)).toBe(0);
  });

  it('clears only the active round', () => {
    const { game } = play(
      { type: 'cardToggled', color: 'red', value: 5 },
      { type: 'roundSelected', round: 1 },
      { type: 'cardToggled', color: 'red', value: 5 },
      { type: 'roundCleared' },
    );
    expect(scoreRound(game, 0, 0)).toBe(-15);
    expect(scoreRound(game, 1, 0)).toBe(0);
  });

  it('keeps names and options when a new game starts', () => {
    const state = play(
      { type: 'playerRenamed', player: 1, name: 'Sam' },
      { type: 'sixthExpeditionToggled' },
      { type: 'cardToggled', color: 'red', value: 5 },
      { type: 'roundSelected', round: 2 },
      { type: 'gameRestarted' },
    );
    expect(state).toEqual({
      ...INITIAL_STATE,
      game: { ...INITIAL_STATE.game, names: ['', 'Sam'], sixthExpedition: true },
    });
  });
});
