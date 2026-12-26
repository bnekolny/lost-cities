import { formatScore, playerName } from '../game/format';
import { scoreGame, scoreRound } from '../game/scoring';
import { PLAYER_IDS, ROUND_IDS, type Game, type PlayerId } from '../game/types';
import styles from './ScoreSheet.module.css';

const MAX_NAME_LENGTH = 16;

interface ScoreSheetProps {
  game: Game;
  onRename: (player: PlayerId, name: string) => void;
}

function describeStandings(game: Game): string {
  const lead = scoreGame(game, 0) - scoreGame(game, 1);
  if (lead === 0) return 'Scores are level.';
  return `${playerName(game, lead > 0 ? 0 : 1)} leads by ${Math.abs(lead)}.`;
}

export function ScoreSheet({ game, onRename }: ScoreSheetProps) {
  return (
    <section className={styles.sheet} aria-labelledby="score-sheet-heading">
      <h2 id="score-sheet-heading" className={styles.heading}>
        Score sheet
      </h2>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">
              <span className="visually-hidden">Round</span>
            </th>
            {PLAYER_IDS.map((player) => (
              <th key={player} scope="col">
                <input
                  className={styles.nameInput}
                  aria-label={`Player ${player + 1} name`}
                  placeholder={`Player ${player + 1}`}
                  value={game.names[player]}
                  maxLength={MAX_NAME_LENGTH}
                  autoComplete="off"
                  enterKeyHint="done"
                  onChange={(event) => onRename(player, event.target.value)}
                />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROUND_IDS.map((round) => (
            <tr key={round}>
              <th scope="row">Round {round + 1}</th>
              {PLAYER_IDS.map((player) => (
                <td key={player}>{formatScore(scoreRound(game, round, player))}</td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Total</th>
            {PLAYER_IDS.map((player) => (
              <td key={player}>{formatScore(scoreGame(game, player))}</td>
            ))}
          </tr>
        </tfoot>
      </table>
      <p className={styles.standings}>{describeStandings(game)}</p>
    </section>
  );
}
