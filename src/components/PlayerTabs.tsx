import { formatScore, playerName } from '../game/format';
import { scoreGame, scoreRound } from '../game/scoring';
import { PLAYER_IDS, type Game, type PlayerId, type RoundId } from '../game/types';
import styles from './PlayerTabs.module.css';

interface PlayerTabsProps {
  game: Game;
  activeRound: RoundId;
  activePlayer: PlayerId;
  onSelect: (player: PlayerId) => void;
}

export function PlayerTabs({
  game,
  activeRound,
  activePlayer,
  onSelect,
}: PlayerTabsProps) {
  return (
    <div className={styles.bar} role="group" aria-label="Player">
      {PLAYER_IDS.map((player) => (
        <button
          key={player}
          type="button"
          className={styles.tab}
          aria-pressed={player === activePlayer}
          onClick={() => onSelect(player)}
        >
          <span className={styles.name}>{playerName(game, player)}</span>{' '}
          <span className={styles.round}>
            Round {activeRound + 1}: {formatScore(scoreRound(game, activeRound, player))}
          </span>{' '}
          <span className={styles.total}>
            {formatScore(scoreGame(game, player))}
            <span className="visually-hidden"> total</span>
          </span>
        </button>
      ))}
    </div>
  );
}
