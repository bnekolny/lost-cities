import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

const button = (name: string | RegExp) => screen.getByRole('button', { name });

describe('App', () => {
  afterEach(() => vi.restoreAllMocks());

  it('scores a player across rounds and survives a reload', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);

    await user.click(button('yellow wager 1'));
    await user.click(button('yellow 10'));
    await user.click(button('yellow 9'));
    await user.click(button('yellow 8'));
    expect(screen.getByLabelText('yellow score')).toHaveTextContent('14');

    await user.click(button('Round 2'));
    await user.click(button('blue 5'));
    expect(button(/^Player 1/)).toHaveTextContent('Round 2: −15 −1 total');

    unmount();
    render(<App />);
    expect(button(/^Player 1/)).toHaveTextContent('Round 2: −15 −1 total');
    expect(screen.getByText('Player 2 leads by 1.')).toBeInTheDocument();
  });

  it('blocks cards the other player holds', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Player 1 name'), 'Alex');
    await user.click(button('red 4'));
    await user.click(button('red wager 1'));
    await user.click(button(/^Player 2/));

    expect(button('red 4, held by Alex')).toBeDisabled();
    expect(button('red wager 3, held by Alex')).toBeDisabled();
    expect(button('red wager 2')).toBeEnabled();
  });

  it('asks before starting a new game', async () => {
    const user = userEvent.setup();
    vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    render(<App />);

    await user.click(button('green 3'));
    await user.click(button('New game'));
    expect(button('green 3')).toHaveAttribute('aria-pressed', 'true');

    confirm.mockReturnValue(true);
    await user.click(button('New game'));
    expect(button('green 3')).toHaveAttribute('aria-pressed', 'false');
  });
});
