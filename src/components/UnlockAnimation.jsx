import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock } from 'lucide-react';

const UnlockAnimation = ({ onComplete }) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1500); // Shake lock
    const t2 = setTimeout(() => setPhase(2), 2500); // Change to unlock + expand
    const t3 = setTimeout(() => setPhase(3), 4000); // Flash white and complete
    const t4 = setTimeout(() => onComplete(), 4500);
    
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background overflow-hidden">
      
      {/* Background Matrix-style scanning line effect */}
      <motion.div 
        initial={{ top: '-10%' }}
        animate={{ top: '110%' }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="absolute w-full h-1 bg-accent-blue/50 shadow-[0_0_20px_rgba(37,99,235,0.8)]"
      />

      <div className="relative z-10 flex flex-col items-center">
        {phase < 2 ? (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={
              phase === 0 
                ? { scale: 1, opacity: 1 }
                : { 
                    x: [-10, 10, -10, 10, -5, 5, 0],
                    rotate: [-5, 5, -5, 5, 0],
                    transition: { duration: 0.5 }
                  }
            }
            className="p-8 bg-[#111] border-2 border-gray-700 rounded-2xl shadow-2xl"
          >
            <Lock className="w-24 h-24 text-gray-500" strokeWidth={1.5} />
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: [1.2, 1], opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
            className="p-8 bg-accent-blue/10 border-2 border-accent-blue rounded-2xl shadow-[0_0_50px_rgba(37,99,235,0.4)]"
          >
            <Unlock className="w-24 h-24 text-accent-blue" strokeWidth={2} />
          </motion.div>
        )}

        <motion.div 
          className="mt-8 font-mono text-xl tracking-[0.2em]"
          animate={{ opacity: phase === 3 ? 0 : 1 }}
        >
          {phase === 0 && <span className="text-gray-500">ANALYZING FINAL KEY...</span>}
          {phase === 1 && <span className="text-yellow-500">DECRYPTING PAYLOAD...</span>}
          {phase >= 2 && <span className="text-accent-blue font-bold">ACCESS GRANTED</span>}
        </motion.div>
      </div>

      {/* Final Flash Effect */}
      <AnimatePresence>
        {phase === 3 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-white z-20"
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default UnlockAnimation;
