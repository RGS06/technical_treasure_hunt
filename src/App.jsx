import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ShieldAlert, AlertTriangle } from 'lucide-react';
import StageCard from './components/StageCard';
import HomeScreen from './components/HomeScreen';
import FinalScreen from './components/FinalScreen';
import ProgressTracker from './components/ProgressTracker';
import UnlockAnimation from './components/UnlockAnimation';

const SECRET_UNLOCK_CODE = "admin_unlock";

function App() {
  const [currentStage, setCurrentStage] = useState(0); 
  const [hasStarted, setHasStarted] = useState(false);
  const [warnings, setWarnings] = useState(0);
  const [isLockedOut, setIsLockedOut] = useState(false);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [unlockInput, setUnlockInput] = useState("");

  useEffect(() => {
    const savedStage = localStorage.getItem('treasureHuntStage');
    const started = localStorage.getItem('treasureHuntStarted');
    const savedWarnings = localStorage.getItem('treasureHuntWarnings');
    const lockedOut = localStorage.getItem('treasureHuntLockedOut');

    if (savedStage) setCurrentStage(parseInt(savedStage, 10));
    if (started === 'true') setHasStarted(true);
    if (savedWarnings) setWarnings(parseInt(savedWarnings, 10));
    if (lockedOut === 'true') setIsLockedOut(true);
  }, []);

  const enforceFullscreen = () => {
    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(err => console.error("Fullscreen request failed", err));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const issueWarning = useCallback(() => {
    if (isLockedOut || showWarningModal) return;
    const newWarnings = warnings + 1;
    setWarnings(newWarnings);
    localStorage.setItem('treasureHuntWarnings', newWarnings.toString());

    if (newWarnings >= 6) {
      setIsLockedOut(true);
      localStorage.setItem('treasureHuntLockedOut', 'true');
    } else {
      setShowWarningModal(true);
    }
  }, [warnings, isLockedOut, showWarningModal]);

  const acknowledgeWarning = () => {
    setShowWarningModal(false);
    enforceFullscreen();
  };

  useEffect(() => {
    if (!hasStarted || isLockedOut || currentStage === 7 || showWarningModal) return;

    const handleBlur = () => issueWarning();
    const handleVisibilityChange = () => {
      if (document.hidden) issueWarning();
    };

    const handleKeyDown = (e) => {
      // Prevent F12
      if (e.key === 'F12') {
        e.preventDefault();
        issueWarning();
      }
      // Prevent Ctrl+Shift+I (DevTools)
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'i') {
        e.preventDefault();
        issueWarning();
      }
      // Prevent Ctrl+C / Ctrl+V
      if (e.ctrlKey && (e.key.toLowerCase() === 'c' || e.key.toLowerCase() === 'v' || e.key.toLowerCase() === 'x')) {
        e.preventDefault();
      }
    };

    const handleContextMenu = (e) => {
      e.preventDefault();
    };

    window.addEventListener('blur', handleBlur);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('contextmenu', handleContextMenu);

    return () => {
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('contextmenu', handleContextMenu);
    };
  }, [hasStarted, isLockedOut, currentStage, showWarningModal, issueWarning]);

  const advanceStage = () => {
    const next = currentStage + 1;
    if (next === 7) {
      setIsUnlocking(true);
    } else {
      setCurrentStage(next);
      localStorage.setItem('treasureHuntStage', next.toString());
    }
  };

  const handleUnlockComplete = () => {
    setIsUnlocking(false);
    setCurrentStage(7);
    localStorage.setItem('treasureHuntStage', '7');
  };

  const startHunt = () => {
    setHasStarted(true);
    setCurrentStage(1);
    localStorage.setItem('treasureHuntStarted', 'true');
    localStorage.setItem('treasureHuntStage', '1');
    enforceFullscreen();
  };

  const resetHunt = () => {
    if (window.confirm("Are you sure you want to reset all progress? This cannot be undone.")) {
      localStorage.clear();
      setHasStarted(false);
      setCurrentStage(0);
      setWarnings(0);
      setIsLockedOut(false);
      setShowWarningModal(false);
    }
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    if (unlockInput === SECRET_UNLOCK_CODE) {
      setIsLockedOut(false);
      setWarnings(0);
      setUnlockInput("");
      localStorage.setItem('treasureHuntWarnings', '0');
      localStorage.setItem('treasureHuntLockedOut', 'false');
      enforceFullscreen();
    } else {
      alert("Incorrect admin code.");
    }
  };

  if (isLockedOut) {
    return (
      <div className="min-h-screen p-4 flex flex-col items-center justify-center bg-background text-gray-200">
        <div className="max-w-md w-full bg-card p-8 rounded-xl border border-red-900 shadow-2xl text-center">
          <AlertTriangle className="w-16 h-16 text-red-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">TERMINAL LOCKED</h2>
          <p className="text-gray-400 mb-6">
            Maximum warnings exceeded. Suspicious activity detected. The terminal has been locked to prevent cheating.
          </p>
          <form onSubmit={handleUnlock} className="space-y-4">
            <input 
              type="password" 
              placeholder="Enter Admin Code"
              className="w-full bg-[#161616] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600"
              value={unlockInput}
              onChange={(e) => setUnlockInput(e.target.value)}
            />
            <button type="submit" className="w-full bg-red-700 hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition-colors">
              UNLOCK TERMINAL
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen p-4 md:p-8 flex flex-col items-center"
      onCopy={(e) => e.preventDefault()}
      onPaste={(e) => e.preventDefault()}
      onCut={(e) => e.preventDefault()}
    >
      <header className="w-full max-w-5xl flex justify-between items-center mb-8 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-card border border-gray-800 rounded-lg">
            <Terminal className="w-6 h-6 text-accent-blue" />
          </div>
          <h1 className="font-display font-bold text-xl tracking-wider text-white hidden sm:block">
            TECH<span className="text-accent-blue">HUNT</span>
          </h1>
        </div>
        {hasStarted && (
          <div className="flex items-center gap-4">
            <div className={`text-xs font-mono px-3 py-1.5 rounded-md border ${warnings > 0 ? 'bg-red-900/20 border-red-900/50 text-red-400' : 'bg-card border-gray-800 text-gray-400'}`}>
              WARNINGS: {warnings}/6
            </div>
            <button 
              onClick={resetHunt}
              className="text-xs font-mono text-gray-500 hover:text-red-400 transition-colors flex items-center gap-2 px-3 py-1.5 border border-transparent hover:border-red-900/50 hover:bg-red-900/20 rounded-md"
            >
              <ShieldAlert className="w-4 h-4" /> RESET
            </button>
          </div>
        )}
      </header>

      <main className="flex-1 w-full max-w-5xl flex flex-col relative z-10">
        <AnimatePresence mode="wait">
          {!hasStarted || currentStage === 0 ? (
            <HomeScreen key="home" onStart={startHunt} />
          ) : currentStage === 7 ? (
            <FinalScreen key="final" onReset={resetHunt} />
          ) : (
            <motion.div 
              key="hunt"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col gap-8 w-full"
            >
              <ProgressTracker currentStage={currentStage} totalStages={6} />
              
              <div className="flex flex-col gap-6 w-full max-w-3xl mx-auto pb-12">
                {[1, 2, 3, 4, 5, 6].map((stageNum) => (
                  <StageCard 
                    key={stageNum}
                    stageNum={stageNum}
                    currentStage={currentStage}
                    advanceStage={advanceStage}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Custom Warning Modal */}
      <AnimatePresence>
        {isUnlocking && <UnlockAnimation onComplete={handleUnlockComplete} />}
        {showWarningModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-card border border-red-900 max-w-md w-full p-8 rounded-xl shadow-2xl text-center"
            >
              <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-white mb-2">WARNING {warnings}/6</h2>
              <p className="text-gray-400 mb-6 font-sans">
                Suspicious activity detected (switching tabs, using restricted keys, or losing window focus). 
                Do not attempt to leave the active window. Further violations will result in a permanent terminal lock.
              </p>
              <button 
                onClick={acknowledgeWarning}
                className="w-full bg-red-700 hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                ACKNOWLEDGE & RETURN
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
