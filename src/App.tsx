import { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import RevealScreen from './components/RevealScreen';
import ClosingScreen from './components/ClosingScreen';
import AmbientMusic from './components/AmbientMusic';

type Stage = 'welcome' | 'reveal' | 'closing';

export default function App() {
  const [stage, setStage] = useState<Stage>('welcome');
  const [name, setName] = useState<string | null>(null);
  const [musicStarted, setMusicStarted] = useState(false);
  const [runId, setRunId] = useState(0);

  const begin = (enteredName: string | null) => {
    setName(enteredName);
    setMusicStarted(true);
    setRunId((id) => id + 1);
    setStage('reveal');
  };

  const replay = () => {
    setRunId((id) => id + 1);
    setStage('welcome');
  };

  return (
    <div className="relative min-h-dvh bg-obsidian-950">
      <AmbientMusic playSignal={musicStarted} />

      {stage === 'welcome' && <WelcomeScreen key={runId} onProceed={begin} />}

      {stage === 'reveal' && (
        <div className="animate-fade-in">
          <RevealScreen key={runId} name={name} onFinish={() => setStage('closing')} />
        </div>
      )}

      {stage === 'closing' && (
        <div className="animate-fade-in">
          <ClosingScreen onReplay={replay} />
        </div>
      )}
    </div>
  );
}
