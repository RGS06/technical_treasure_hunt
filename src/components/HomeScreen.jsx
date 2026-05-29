import { motion } from 'framer-motion';
import { Terminal, Shield, Lock, ShieldAlert } from 'lucide-react';

const HomeScreen = ({ onStart }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto py-12 md:py-20"
    >
      <div className="text-center mb-16 relative">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-4 tracking-tight text-white">
            TECHNICAL
            <br />
            <span className="text-accent-blue">TREASURE HUNT</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 font-mono mt-6">
            A command-line based technical puzzle challenge
          </p>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 w-full mb-16">
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 flex flex-col justify-center"
        >
          <div className="flex items-center gap-4 mb-6">
            <Shield className="w-8 h-8 text-accent-blue" />
            <h2 className="text-2xl font-display font-semibold text-white">Mission Rules</h2>
          </div>
          <ul className="space-y-4 font-mono text-gray-300">
            <li className="flex items-start gap-3">
              <Terminal className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
              <span>Complete tasks sequentially. Answers are case-insensitive.</span>
            </li>
            <li className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-accent-blue shrink-0 mt-0.5" />
              <span>Penalty System: Multiple incorrect attempts will trigger a 10-second system cooldown.</span>
            </li>
            <li className="flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <span>Security Protocol: Switching tabs or using unauthorized shortcuts yields a warning. 3 warnings = Permanent Lockout.</span>
            </li>
          </ul>
        </motion.div>

        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-8 flex flex-col justify-between relative overflow-hidden"
        >
          <div>
            <h3 className="text-lg font-mono text-gray-400 mb-4 uppercase tracking-widest">System Status</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm font-mono">
                <span className="text-gray-500">Terminal Link:</span>
                <span className="text-accent-green">SECURE</span>
              </div>
              <div className="flex justify-between items-center text-sm font-mono">
                <span className="text-gray-500">Progress Tracker:</span>
                <span className="text-accent-blue">INITIALIZED</span>
              </div>
              <div className="flex justify-between items-center text-sm font-mono mt-4 pt-4 border-t border-gray-800">
                <span className="text-gray-500">Anti-Cheat:</span>
                <span className="text-accent-green">ACTIVE</span>
              </div>
            </div>
          </div>
          
          <div className="mt-8">
            <button onClick={onStart} className="primary-btn w-full flex items-center justify-center gap-3">
              <Terminal className="w-5 h-5" />
              START HUNT
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="w-full flex justify-between items-center px-4 max-w-2xl mx-auto opacity-40"
      >
        {[1, 2, 3, 4, 5, 6].map((i, idx) => (
          <div key={i} className="flex items-center">
            <div className="w-10 h-10 rounded-full border-2 border-gray-700 flex items-center justify-center bg-[#111]">
              <Lock className="w-4 h-4 text-gray-600" />
            </div>
            {idx < 5 && <div className="w-4 md:w-12 h-0.5 bg-gray-800" />}
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default HomeScreen;
