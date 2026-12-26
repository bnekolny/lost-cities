import type { RoundId } from '../game/types';
import styles from './GameSettings.module.css';

interface GameSettingsProps {
  sixthExpedition: boolean;
  activeRound: RoundId;
  onToggleSixthExpedition: () => void;
  onClearRound: () => void;
  onRestartGame: () => void;
}

export function GameSettings({
  sixthExpedition,
  activeRound,
  onToggleSixthExpedition,
  onClearRound,
  onRestartGame,
}: GameSettingsProps) {
  return (
    <section className={styles.settings} aria-label="Game settings">
      <label className={styles.option}>
        <input
          type="checkbox"
          checked={sixthExpedition}
          onChange={onToggleSixthExpedition}
        />
        Play with a sixth color (purple)
      </label>
      <div className={styles.actions}>
        <button type="button" className={styles.button} onClick={onClearRound}>
          Clear round {activeRound + 1}
        </button>
        <button type="button" className={styles.button} onClick={onRestartGame}>
          New game
        </button>
      </div>
    </section>
  );
}
