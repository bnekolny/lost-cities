import {
  WAGERS_PER_COLOR,
  opponentOf,
  type CardValue,
  type Expedition,
  type ExpeditionColor,
  type Game,
  type Pair,
  type PlayerId,
  type Round,
  type RoundId,
  type Tableau,
} from '../game/types';

export interface AppState {
  readonly game: Game;
  readonly activeRound: RoundId;
  readonly activePlayer: PlayerId;
}

export type GameAction =
  | { type: 'cardToggled'; color: ExpeditionColor; value: CardValue }
  | { type: 'wagersChanged'; color: ExpeditionColor; wagers: number }
  | { type: 'roundSelected'; round: RoundId }
  | { type: 'playerSelected'; player: PlayerId }
  | { type: 'playerRenamed'; player: PlayerId; name: string }
  | { type: 'sixthExpeditionToggled' }
  | { type: 'roundCleared' }
  | { type: 'gameRestarted' };

const EMPTY_EXPEDITION: Expedition = { wagers: 0, cards: [] };

const EMPTY_TABLEAU: Tableau = {
  yellow: EMPTY_EXPEDITION,
  blue: EMPTY_EXPEDITION,
  white: EMPTY_EXPEDITION,
  green: EMPTY_EXPEDITION,
  red: EMPTY_EXPEDITION,
  purple: EMPTY_EXPEDITION,
};

const EMPTY_ROUND: Round = [EMPTY_TABLEAU, EMPTY_TABLEAU];

export const INITIAL_STATE: AppState = {
  game: {
    names: ['', ''],
    sixthExpedition: false,
    rounds: [EMPTY_ROUND, EMPTY_ROUND, EMPTY_ROUND],
  },
  activeRound: 0,
  activePlayer: 0,
};

function replacePlayer<T>(pair: Pair<T>, player: PlayerId, value: T): Pair<T> {
  return player === 0 ? [value, pair[1]] : [pair[0], value];
}

function replaceActiveRound(state: AppState, round: Round): AppState {
  const [first, second, third] = state.game.rounds;
  const rounds: Game['rounds'] = [
    state.activeRound === 0 ? round : first,
    state.activeRound === 1 ? round : second,
    state.activeRound === 2 ? round : third,
  ];
  return { ...state, game: { ...state.game, rounds } };
}

function replaceExpedition(
  state: AppState,
  color: ExpeditionColor,
  expedition: Expedition,
): AppState {
  const round = state.game.rounds[state.activeRound];
  const tableau = { ...round[state.activePlayer], [color]: expedition };
  return replaceActiveRound(state, replacePlayer(round, state.activePlayer, tableau));
}

export function gameReducer(state: AppState, action: GameAction): AppState {
  const { game, activePlayer } = state;
  const round = game.rounds[state.activeRound];

  switch (action.type) {
    case 'cardToggled': {
      const { color, value } = action;
      const expedition = round[activePlayer][color];
      if (expedition.cards.includes(value)) {
        const cards = expedition.cards.filter((card) => card !== value);
        return replaceExpedition(state, color, { ...expedition, cards });
      }
      // There is one copy of each numbered card, so only one player can hold it.
      if (round[opponentOf(activePlayer)][color].cards.includes(value)) return state;
      const cards = [...expedition.cards, value].sort((a, b) => a - b);
      return replaceExpedition(state, color, { ...expedition, cards });
    }
    case 'wagersChanged': {
      const { color, wagers } = action;
      const available = WAGERS_PER_COLOR - round[opponentOf(activePlayer)][color].wagers;
      if (wagers < 0 || wagers > available) return state;
      return replaceExpedition(state, color, { ...round[activePlayer][color], wagers });
    }
    case 'roundSelected':
      return { ...state, activeRound: action.round };
    case 'playerSelected':
      return { ...state, activePlayer: action.player };
    case 'playerRenamed': {
      const names = replacePlayer(game.names, action.player, action.name);
      return { ...state, game: { ...game, names } };
    }
    case 'sixthExpeditionToggled':
      return { ...state, game: { ...game, sixthExpedition: !game.sixthExpedition } };
    case 'roundCleared':
      return replaceActiveRound(state, EMPTY_ROUND);
    case 'gameRestarted':
      return {
        ...INITIAL_STATE,
        game: {
          ...INITIAL_STATE.game,
          names: game.names,
          sixthExpedition: game.sixthExpedition,
        },
      };
  }
}
