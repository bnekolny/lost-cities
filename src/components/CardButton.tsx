import type { ReactNode } from 'react';
import styles from './CardButton.module.css';

interface CardButtonProps {
  label: string;
  selected: boolean;
  /** Name of the other player when they already hold this card. */
  heldBy: string | undefined;
  onClick: () => void;
  children: ReactNode;
}

export function CardButton({
  label,
  selected,
  heldBy,
  onClick,
  children,
}: CardButtonProps) {
  const held = heldBy !== undefined;

  return (
    <button
      type="button"
      className={styles.card}
      aria-label={held ? `${label}, held by ${heldBy}` : label}
      aria-pressed={selected}
      disabled={held}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
