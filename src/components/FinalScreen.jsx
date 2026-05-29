import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, RotateCcw } from 'lucide-react';
import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

const FinalScreen = ({ onReset }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  const email = "raghugs.cs@sode-edu.in";
  const quoteLines = [
    "Code is like humor.",
    "When you have to explain it,",
    "it's bad."
  ];
  const fullMessage = "Code is like humor. When you have to explain it, it's bad.";

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    
    // Trigger confetti after a slight delay
    const timer1 = setTimeout(() => {
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#2563eb', '#ffffff', '#111111']
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#2563eb', '#ffffff', '#111111']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }, 500);

    // Reveal instructions after quote finishes animating
    const timer2 = setTimeout(() => {
      setShowInstructions(true);
    }, 4500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const copyToClipboard = (text, type) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      if (type === 'email') {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      } else {
        setCopiedMessage(true);
        setTimeout(() => setCopiedMessage(false), 2000);
      }
    } catch (err) {
      console.error('Fallback: Oops, unable to copy', err);
    }
    document.body.removeChild(textArea);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.8, delayChildren: 1.5 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10, filter: 'blur(5px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 1, ease: "easeOut" } 
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center w-full max-w-3xl mx-auto py-12 relative"
    >
      {/* Subtle dark fade background overlay */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="fixed inset-0 bg-black/40 pointer-events-none z-0"
      />

      <div className="glass-card p-8 md:p-12 w-full relative z-10 text-center border-accent-blue shadow-[0_0_30px_rgba(37,99,235,0.2)]">
        <motion.div 
          initial={{ y: -20, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-2 tracking-tight">
            MISSION COMPLETE
          </h2>
          <p className="text-accent-blue font-mono text-lg mb-10 tracking-widest">SYSTEM FULLY UNLOCKED</p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="bg-[#0a0a0a] border border-gray-800 rounded-xl p-8 md:p-12 mb-10 max-w-2xl mx-auto shadow-inner"
        >
          <div className="font-mono text-xl md:text-3xl text-gray-200 italic leading-loose flex flex-col gap-2">
            {quoteLines.map((line, idx) => (
              <motion.span key={idx} variants={itemVariants} className="block">
                {line}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <AnimatePresence>
          {showInstructions && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.8 }}
              className="text-left bg-[#111] p-6 md:p-8 rounded-xl border border-gray-800 mb-8 overflow-hidden"
            >
              <h3 className="text-xl font-display font-semibold text-white mb-4 flex items-center gap-2">
                <Check className="w-5 h-5 text-accent-blue" />
                Final Instructions
              </h3>
              <p className="text-gray-400 font-sans mb-6">
                Send an email to the address below. The earliest correct submission wins.
              </p>
              
              <div className="space-y-6 font-mono text-sm md:text-base">
                <div>
                  <span className="text-gray-500 block mb-2 text-xs uppercase tracking-widest">To:</span>
                  <div className="flex justify-between items-center bg-[#0a0a0a] p-3 rounded-lg border border-gray-800">
                    <span className="text-white">{email}</span>
                    <button 
                      onClick={() => copyToClipboard(email, 'email')}
                      className="flex items-center gap-2 text-xs font-bold text-accent-blue hover:text-blue-400 transition-colors"
                    >
                      <AnimatePresence mode="wait">
                        {copiedEmail ? (
                          <motion.span key="copied" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="flex items-center gap-1 text-green-500">
                            <Check className="w-4 h-4" /> COPIED
                          </motion.span>
                        ) : (
                          <motion.span key="copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-1">
                            <Copy className="w-4 h-4" /> COPY EMAIL ID
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                </div>
                
                <div>
                  <span className="text-gray-500 block mb-2 text-xs uppercase tracking-widest">Subject:</span>
                  <div className="bg-[#0a0a0a] p-3 rounded-lg border border-gray-800 text-gray-300">
                    Technical Treasure Hunt Submission
                  </div>
                </div>
                
                <div>
                  <span className="text-gray-500 block mb-2 text-xs uppercase tracking-widest">Body Format:</span>
                  <div className="bg-[#0a0a0a] p-5 rounded-lg border border-gray-800 text-gray-300 whitespace-pre-wrap select-none leading-relaxed">
                    Team Name / Number: [Your Team Details]{'\n\n'}---{'\n\n'}Final Message:{'\n'}{fullMessage}
                  </div>
                  <div className="flex justify-end mt-3">
                    <button 
                      onClick={() => copyToClipboard(`Team Name / Number:\n\n---\n\nFinal Message:\n${fullMessage}`, 'message')}
                      className="flex items-center gap-2 text-xs font-bold text-accent-blue hover:text-blue-400 transition-colors bg-accent-blue/10 px-4 py-2 rounded-lg"
                    >
                      <AnimatePresence mode="wait">
                        {copiedMessage ? (
                          <motion.span key="copied" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="flex items-center gap-1 text-green-500">
                            <Check className="w-4 h-4" /> COPIED
                          </motion.span>
                        ) : (
                          <motion.span key="copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-1">
                            <Copy className="w-4 h-4" /> COPY FINAL MESSAGE
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-12 flex justify-center">
          <button 
            onClick={onReset}
            className="secondary-btn flex items-center gap-2 text-gray-500 hover:text-red-500 hover:border-red-900/50 hover:bg-red-900/10"
          >
            <RotateCcw className="w-4 h-4" />
            RESET HUNT
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default FinalScreen;
