import { ROUND_IDS, type RoundId } from '../game/types';
import styles from './RoundTabs.module.css';

interface RoundTabsProps {
  activeRound: RoundId;
  onSelect: (round: RoundId) => void;
}

export function RoundTabs({ activeRound, onSelect }: RoundTabsProps) {
  return (
    <div className={styles.group} role="group" aria-label="Round">
      <span className={styles.label} aria-hidden="true">
        Round
      </span>
      {ROUND_IDS.map((round) => (
        <button
          key={round}
          type="button"
          className={styles.tab}
          aria-label={`Round ${round + 1}`}
          aria-pressed={round === activeRound}
          onClick={() => onSelect(round)}
        >
          {round + 1}
        </button>
      ))}
    </div>
  );
}
