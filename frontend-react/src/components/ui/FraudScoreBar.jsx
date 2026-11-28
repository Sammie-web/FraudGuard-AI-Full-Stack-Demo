import React, { useEffect, useState } from 'react';

const FraudScoreBar = ({ score }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    // Add small delay for animation
    const timer = setTimeout(() => {
      setWidth(score);
    }, 100);
    return () => clearTimeout(timer);
  }, [score]);

  let colorClass = 'bg-success';
  if (score > 30) colorClass = 'bg-warning';
  if (score > 60) colorClass = 'bg-orange-500';
  if (score > 85) colorClass = 'bg-destructive';

  return (
    <div className="flex items-center gap-3 w-full">
      <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
        <div 
          className={`h-full rounded-full transition-all duration-1000 ease-out ${colorClass}`}
          style={{ width: `${width}%` }}
        />
      </div>
      <div className="text-sm font-mono text-white/50 font-medium w-8 text-right">
        {score}
      </div>
    </div>
  );
};

export default FraudScoreBar;
