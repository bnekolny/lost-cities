import { useId } from 'react';
import { formatScore } from '../game/format';
import { EXPEDITION_COST, scoreExpedition, type ExpeditionScore } from '../game/scoring';
import {
  CARD_VALUES,
  WAGERS_PER_COLOR,
  type CardValue,
  type Expedition,
  type ExpeditionColor,
} from '../game/types';
import { CardButton } from './CardButton';
import { ExpeditionScene } from './ExpeditionScene';
import styles from './ExpeditionPanel.module.css';

interface ExpeditionPanelProps {
  color: ExpeditionColor;
  expedition: Expedition;
  opponentExpedition: Expedition;
  opponentName: string;
  onToggleCard: (value: CardValue) => void;
  onChangeWagers: (wagers: number) => void;
}

const WAGER_SLOTS = Array.from({ length: WAGERS_PER_COLOR }, (_, index) => index + 1);

function describeScore({ started, cardSum, multiplier, bonus }: ExpeditionScore): string {
  if (!started) return 'Not started';
  const base = `${cardSum} − ${EXPEDITION_COST}`;
  const multiplied = multiplier > 1 ? `(${base}) × ${multiplier}` : base;
  return bonus > 0 ? `${multiplied} + ${bonus}` : multiplied;
}

export function ExpeditionPanel({
  color,
  expedition,
  opponentExpedition,
  opponentName,
  onToggleCard,
  onChangeWagers,
}: ExpeditionPanelProps) {
  const headingId = useId();
  const score = scoreExpedition(expedition);
  const { wagers } = expedition;
  const wagersAvailable = WAGERS_PER_COLOR - opponentExpedition.wagers;

  return (
    <section className={styles.panel} data-color={color} aria-labelledby={headingId}>
      <header className={styles.header}>
        <ExpeditionScene color={color} />
        <div className={styles.caption}>
          <h2 id={headingId} className={styles.name}>
            {color}
          </h2>

          <output className={styles.score} aria-label={`${color} score`}>
            {formatScore(score.total)}
          </output>
        </div>
      </header>
      <p className={styles.breakdown}>{describeScore(score)}</p>

      <div className={styles.cards}>
        {WAGER_SLOTS.map((slot) => {
          const selected = slot <= wagers;
          return (
            <CardButton
              key={`wager-${slot}`}
              label={`${color} wager ${slot}`}
              selected={selected}
              heldBy={slot > wagersAvailable ? opponentName : undefined}
              onClick={() => onChangeWagers(selected ? wagers - 1 : wagers + 1)}
            >
              ×{slot + 1}
            </CardButton>
          );
        })}
        {CARD_VALUES.map((value) => (
          <CardButton
            key={value}
            label={`${color} ${value}`}
            selected={expedition.cards.includes(value)}
            heldBy={opponentExpedition.cards.includes(value) ? opponentName : undefined}
            onClick={() => onToggleCard(value)}
          >
            {value}
          </CardButton>
        ))}
      </div>
    </section>
  );
}
