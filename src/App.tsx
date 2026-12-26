import styles from './App.module.css';
import { ExpeditionPanel } from './components/ExpeditionPanel';
import { GameSettings } from './components/GameSettings';
import { PlayerTabs } from './components/PlayerTabs';
import { RoundTabs } from './components/RoundTabs';
import { ScoreSheet } from './components/ScoreSheet';
import { playerName } from './game/format';
import { activeColors } from './game/scoring';
import { opponentOf } from './game/types';
import { usePersistentGame } from './state/usePersistentGame';

export function App() {
  const [{ game, activeRound, activePlayer }, dispatch] = usePersistentGame();
  const round = game.rounds[activeRound];
  const opponent = opponentOf(activePlayer);
  const opponentName = playerName(game, opponent);

  function clearRound() {
    if (window.confirm(`Clear both players’ cards from round ${activeRound + 1}?`)) {
      dispatch({ type: 'roundCleared' });
    }
  }

  function restartGame() {
    if (window.confirm('Start a new game? All three rounds will be cleared.')) {
      dispatch({ type: 'gameRestarted' });
      window.scrollTo({ top: 0 });
    }
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Lost Cities Scorer</h1>
        <RoundTabs
          activeRound={activeRound}
          onSelect={(selected) => dispatch({ type: 'roundSelected', round: selected })}
        />
      </header>

      <PlayerTabs
        game={game}
        activeRound={activeRound}
        activePlayer={activePlayer}
        onSelect={(player) => dispatch({ type: 'playerSelected', player })}
      />

      <main className={styles.main}>
        <section
          className={styles.expeditions}
          aria-label={`${playerName(game, activePlayer)}, round ${activeRound + 1}`}
        >
          {activeColors(game.sixthExpedition).map((color) => (
            <ExpeditionPanel
              key={color}
              color={color}
              expedition={round[activePlayer][color]}
              opponentExpedition={round[opponent][color]}
              opponentName={opponentName}
              onToggleCard={(value) => dispatch({ type: 'cardToggled', color, value })}
              onChangeWagers={(wagers) =>
                dispatch({ type: 'wagersChanged', color, wagers })
              }
            />
          ))}
        </section>

        <ScoreSheet
          game={game}
          onRename={(player, name) => dispatch({ type: 'playerRenamed', player, name })}
        />

        <GameSettings
          sixthExpedition={game.sixthExpedition}
          activeRound={activeRound}
          onToggleSixthExpedition={() => dispatch({ type: 'sixthExpeditionToggled' })}
          onClearRound={clearRound}
          onRestartGame={restartGame}
        />
      </main>

      <footer className={styles.footer}>
        Unofficial fan-made score keeper for the Lost Cities card game. Not affiliated
        with or endorsed by its designer or publishers.
      </footer>
    </div>
  );
}
