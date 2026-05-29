import { useState, useEffect, useRef } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, CheckCircle2, ChevronRight, AlertCircle, ShieldAlert } from 'lucide-react';
import stagesData from '../data/stagesData';

const StageCard = ({ stageNum, currentStage, advanceStage }) => {
  const isCompleted = currentStage > stageNum;
  const isCurrent = currentStage === stageNum;
  const isLocked = currentStage < stageNum;

  const [inputs, setInputs] = useState({});
  const [error, setError] = useState(false);
  const [part2Active, setPart2Active] = useState(false);
  
  // New states for cooldown and success
  const [incorrectAttempts, setIncorrectAttempts] = useState(0);
  const [cooldownLeft, setCooldownLeft] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const controls = useAnimation();
  const stageInfo = stagesData[stageNum];
  const inputRef = useRef(null);

  // Cooldown timer
  useEffect(() => {
    if (cooldownLeft > 0) {
      const timer = setTimeout(() => setCooldownLeft(c => c - 1), 1000);
      return () => clearTimeout(timer);
    } else if (cooldownLeft === 0 && incorrectAttempts > 0 && isCurrent && !error) {
      // Focus back after cooldown finishes
      if (inputRef.current) {
        setTimeout(() => inputRef.current.focus(), 100);
      }
    }
  }, [cooldownLeft, incorrectAttempts, isCurrent, error]);

  useEffect(() => {
    if (error) {
      controls.start({
        x: [-10, 10, -10, 10, 0],
        transition: { duration: 0.4 }
      });
      const timer = setTimeout(() => setError(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [error, controls]);

  const handleInputChange = (key, value) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  const triggerCooldown = () => {
    const attempts = incorrectAttempts + 1;
    setIncorrectAttempts(attempts);
    
    // Stage 4 Part 1 forgiveness: allow 1 extra attempt
    const isStage4Part1 = stageInfo.type === 'multi_step' && !part2Active;
    const penaltyThreshold = isStage4Part1 ? 2 : 1;

    if (attempts > penaltyThreshold) {
      setCooldownLeft(10); // 10 second cooldown
    }
  };

  const handleSuccess = () => {
    setIsSuccess(true);
    setTimeout(() => {
      advanceStage();
    }, 1500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isCurrent || cooldownLeft > 0 || isSuccess) return;

    if (stageInfo.type === 'multi_step') {
      if (!part2Active) {
        // Validate Part 1
        const isValid = stageInfo.fields.every(field => {
          const val = (inputs[field.id] || '').trim().toLowerCase();
          return field.expected.some(exp => val.includes(exp.toLowerCase()) || exp.toLowerCase().includes(val));
        });
        
        if (isValid) {
          setIsSuccess(true);
          setTimeout(() => {
            setPart2Active(true);
            setIsSuccess(false);
            setIncorrectAttempts(0);
          }, 1000);
        } else {
          setError(true);
          triggerCooldown();
        }
      } else {
        // Validate Part 2
        const val = (inputs['part2'] || '').trim().toLowerCase();
        const isValid = stageInfo.part2.expected.some(exp => exp.toLowerCase() === val);
        if (isValid) handleSuccess();
        else {
          setError(true);
          triggerCooldown();
        }
      }
      return;
    }

    let isValid = false;

    if (stageInfo.type === 'single') {
      const val = (inputs['single'] || '').trim().toLowerCase();
      isValid = stageInfo.expected.some(exp => exp.toLowerCase() === val);
    }

    if (isValid) {
      handleSuccess();
    } else {
      setError(true);
      triggerCooldown();
    }
  };

  if (isLocked) {
    return (
      <div className="glass-card opacity-50 p-6 flex items-center justify-between pointer-events-none select-none blur-[1px]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-[#111] rounded-lg border border-gray-800">
            <Lock className="w-6 h-6 text-gray-600" />
          </div>
          <h3 className="text-xl font-display font-medium text-gray-500">Student {stageNum} — Locked</h3>
        </div>
      </div>
    );
  }

  if (isCompleted) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 flex items-center justify-between border-accent-blue/30 bg-[#0a0a0a]"
      >
        <div className="flex items-center gap-4">
          <div className="p-3 bg-accent-blue/10 rounded-lg border border-accent-blue/30">
            <CheckCircle2 className="w-6 h-6 text-accent-blue" />
          </div>
          <div>
            <h3 className="text-xl font-display font-medium text-white">Student {stageNum} — {stageInfo.title}</h3>
            <p className="text-sm font-mono text-gray-500 mt-1">Access Granted. Stage complete.</p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative"
    >
      <motion.div 
        animate={controls}
        className={`glass-card p-6 md:p-8 relative overflow-hidden transition-all duration-500 
          ${error ? 'border-red-900' : isSuccess ? 'border-accent-blue' : 'border-gray-800'}`}
      >
        <div className={`absolute top-0 left-0 w-1 h-full transition-colors duration-500 ${isSuccess ? 'bg-accent-blue' : 'bg-gray-600'}`} />
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-display font-semibold text-white mb-2">Student {stageNum} — {stageInfo.title}</h2>
            <div className="flex items-center gap-2 text-gray-400 font-mono text-sm">
              <span className={`w-2 h-2 rounded-full ${isSuccess ? 'bg-accent-blue' : 'bg-gray-500 animate-pulse'}`}></span>
              {isSuccess ? 'ACCESS GRANTED' : 'MISSION ACTIVE'}
            </div>
          </div>
          <div className={`p-3 rounded-lg border transition-colors duration-500 hidden sm:block ${isSuccess ? 'bg-accent-blue/10 border-accent-blue/30' : 'bg-[#111] border-gray-800'}`}>
            <Unlock className={`w-6 h-6 transition-colors duration-500 ${isSuccess ? 'text-accent-blue' : 'text-gray-500'}`} />
          </div>
        </div>

        <div className="space-y-8 relative">
          
          {/* Cooldown Overlay */}
          <AnimatePresence>
            {cooldownLeft > 0 && (
              <motion.div 
                initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
                animate={{ opacity: 1, backdropFilter: 'blur(8px)' }}
                exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
                className="absolute inset-[-2rem] z-20 flex flex-col items-center justify-center bg-black/60 rounded-xl border border-red-900/50"
              >
                <ShieldAlert className="w-12 h-12 text-red-500 mb-4" />
                <h3 className="text-xl font-bold text-white tracking-widest mb-2">ACCESS DENIED</h3>
                <p className="text-gray-400 font-mono mb-4 text-sm">System cooldown initiated.</p>
                <div className="text-4xl font-mono font-bold text-red-500 flex items-center justify-center w-20 h-20 rounded-full border-2 border-red-900/50">
                  <motion.span
                    key={cooldownLeft}
                    initial={{ scale: 1.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                  >
                    {cooldownLeft}
                  </motion.span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            {stageInfo.type === 'single' ? (
              <div>
                <input
                  ref={inputRef}
                  type="text"
                  placeholder={stageInfo.placeholder || "Enter decryption key..."}
                  disabled={cooldownLeft > 0 || isSuccess}
                  className={`glass-input ${error ? 'border-red-900 focus:border-red-900' : isSuccess ? 'border-accent-blue text-accent-blue shadow-[0_0_15px_rgba(37,99,235,0.2)]' : ''}`}
                  value={inputs['single'] || ''}
                  onChange={(e) => handleInputChange('single', e.target.value)}
                  required
                />
              </div>
            ) : stageInfo.type === 'multi_step' ? (
              !part2Active ? (
                <div className="space-y-4">
                  {stageInfo.fields.map((field, idx) => (
                    <div key={field.id}>
                      <label className="block text-gray-400 font-mono text-sm mb-2">{field.label}</label>
                      <input
                        ref={idx === 0 ? inputRef : null}
                        type="text"
                        disabled={cooldownLeft > 0 || isSuccess}
                        className={`glass-input ${error ? 'border-red-900 focus:border-red-900' : isSuccess ? 'border-accent-blue text-accent-blue' : ''}`}
                        value={inputs[field.id] || ''}
                        onChange={(e) => handleInputChange(field.id, e.target.value)}
                        required
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <input
                    ref={inputRef}
                    type="text"
                    placeholder="Enter final decryption key..."
                    disabled={cooldownLeft > 0 || isSuccess}
                    className={`glass-input ${error ? 'border-red-900 focus:border-red-900' : isSuccess ? 'border-accent-blue text-accent-blue shadow-[0_0_15px_rgba(37,99,235,0.2)]' : ''}`}
                    value={inputs['part2'] || ''}
                    onChange={(e) => handleInputChange('part2', e.target.value)}
                    required
                  />
                </motion.div>
              )
            ) : null}

            <div className="pt-4 flex items-center justify-between h-12">
              <AnimatePresence mode="wait">
                {error && (
                  <motion.div 
                    key="error"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="text-red-500 flex items-center gap-2 font-mono text-sm"
                  >
                    <AlertCircle className="w-4 h-4" />
                    Incorrect clue. Try again.
                  </motion.div>
                )}
                {isSuccess && (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-accent-blue flex items-center gap-2 font-mono text-sm font-bold tracking-widest"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    ACCESS GRANTED
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div className={(error || isSuccess) ? "" : "ml-auto"}>
                <button 
                  type="submit" 
                  disabled={cooldownLeft > 0 || isSuccess}
                  className={`primary-btn flex items-center gap-2 py-3 px-6 text-sm ${cooldownLeft > 0 || isSuccess ? 'opacity-50 cursor-not-allowed hover:transform-none' : ''}`}
                >
                  {stageInfo.type === 'multi_step' && !part2Active ? 'VALIDATE' : 'SUBMIT'} <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default StageCard;
