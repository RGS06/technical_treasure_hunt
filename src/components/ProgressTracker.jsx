import { Check, Lock, Zap } from 'lucide-react';

const ProgressTracker = ({ currentStage, totalStages }) => {
  return (
    <div className="w-full max-w-3xl mx-auto mb-8 px-4">
      <div className="flex justify-between items-center relative">
        {/* Background Line */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-800 -translate-y-1/2 z-0 rounded-full" />
        
        {/* Progress Line */}
        <div 
          className="absolute top-1/2 left-0 h-1 bg-accent-blue -translate-y-1/2 z-0 rounded-full transition-all duration-700 ease-out"
          style={{ width: `${((Math.min(currentStage, totalStages) - 1) / (totalStages - 1)) * 100}%` }}
        />

        {[...Array(totalStages)].map((_, i) => {
          const stage = i + 1;
          const isCompleted = currentStage > stage;
          const isCurrent = currentStage === stage;
          const isLocked = currentStage < stage;

          return (
            <div key={stage} className="relative z-10 flex flex-col items-center">
              <div 
                className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center border-2 transition-all duration-500
                  ${isCompleted ? 'bg-accent-blue border-accent-blue text-white' : ''}
                  ${isCurrent ? 'bg-[#111] border-accent-blue text-accent-blue' : ''}
                  ${isLocked ? 'bg-[#111] border-gray-700 text-gray-600' : ''}
                `}
              >
                {isCompleted && <Check className="w-5 h-5 md:w-6 md:h-6" />}
                {isCurrent && <Zap className="w-5 h-5 md:w-6 md:h-6" />}
                {isLocked && <Lock className="w-4 h-4 md:w-5 md:h-5" />}
              </div>
              <div className="absolute top-14 text-xs font-mono font-medium whitespace-nowrap">
                <span className={`
                  ${isCompleted ? 'text-accent-blue' : ''}
                  ${isCurrent ? 'text-white' : ''}
                  ${isLocked ? 'text-gray-600' : ''}
                `}>
                  Student {stage}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressTracker;
