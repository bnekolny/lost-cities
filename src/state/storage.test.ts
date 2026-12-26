import { describe, expect, it } from 'vitest';
import { INITIAL_STATE, gameReducer } from './gameReducer';
import { STORAGE_KEY, loadState, saveState } from './storage';

describe('storage', () => {
  it('restores what was saved', () => {
    const state = gameReducer(INITIAL_STATE, {
      type: 'cardToggled',
      color: 'white',
      value: 9,
    });
    saveState(state);
    expect(loadState()).toEqual(state);
  });

  it.each([
    ['nothing saved', null],
    ['invalid JSON', '{'],
    ['an unexpected shape', '{"game":{}}'],
    ['an impossible card', JSON.stringify(INITIAL_STATE).replace('[]', '[11]')],
  ])('starts fresh with %s', (_description, saved) => {
    if (saved !== null) localStorage.setItem(STORAGE_KEY, saved);
    expect(loadState()).toEqual(INITIAL_STATE);
  });
});
