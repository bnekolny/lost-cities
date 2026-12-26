import { describe, expect, it } from 'vitest';
import { scoreExpedition } from './scoring';
import { CARD_VALUES, type CardValue } from './types';

describe('scoreExpedition', () => {
  it.each<[string, number, CardValue[], number]>([
    ['scores nothing when not started', 0, [], 0],
    ['charges the cost once a card is played', 0, [2], -18],
    ['breaks even at 20', 0, [2, 8, 10], 0],
    ['multiplies a profit', 1, [5, 6, 7, 8], 12],
    ['multiplies a loss', 2, [4, 6], -30],
    ['charges for wagers without numbered cards', 3, [], -80],
    ['gives no bonus at seven cards', 0, [2, 3, 4, 5, 6, 7, 8], 15],
    ['adds the bonus at eight cards', 0, [2, 3, 4, 5, 6, 7, 8, 9], 44],
    ['counts wagers towards the bonus, unmultiplied', 3, [2, 3, 4, 5, 6], 20],
    ['reaches the maximum possible score', 3, [...CARD_VALUES], 156],
  ])('%s', (_description, wagers, cards, expected) => {
    expect(scoreExpedition({ wagers, cards }).total).toBe(expected);
  });
});
