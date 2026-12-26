import { useEffect, useReducer, type Dispatch } from 'react';
import { gameReducer, type AppState, type GameAction } from './gameReducer';
import { loadState, saveState } from './storage';

export function usePersistentGame(): [AppState, Dispatch<GameAction>] {
  const [state, dispatch] = useReducer(gameReducer, undefined, loadState);

  useEffect(() => saveState(state), [state]);

  return [state, dispatch];
}
