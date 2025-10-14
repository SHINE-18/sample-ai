import React from 'react';

const LoadingIndicator = () => {
  return (
    <div className="flex items-start gap-3">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">🍎</div>
      <div className="p-4 rounded-xl chat-bubble-bot max-w-lg flex items-center justify-center">
        <div className="dot-flashing"></div>
      </div>
    </div>
  );
};

export default LoadingIndicator;
