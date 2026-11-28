import React from 'react';

const Badge = ({ children, status, riskLevel, className = '' }) => {
  let colorClass = 'border-white/10 text-white/50 bg-white/5'; // default

  if (status) {
    switch (status.toLowerCase()) {
      case 'pending': colorClass = 'border-warning/20 text-warning bg-warning/10'; break;
      case 'approved': colorClass = 'border-success/20 text-success bg-success/10'; break;
      case 'resolved': colorClass = 'border-success/20 text-success bg-success/10'; break;
      case 'blocked': colorClass = 'border-destructive/20 text-destructive bg-destructive/10'; break;
      case 'failed': colorClass = 'border-destructive/20 text-destructive bg-destructive/10'; break;
      case 'flagged': colorClass = 'border-accent/20 text-accent bg-accent/10'; break;
    }
  }

  if (riskLevel) {
    switch (riskLevel.toLowerCase()) {
      case 'low': colorClass = 'border-success/20 text-success bg-success/10'; break;
      case 'medium': colorClass = 'border-warning/20 text-warning bg-warning/10'; break;
      case 'high': colorClass = 'border-orange-500/20 text-orange-500 bg-orange-500/10'; break;
      case 'critical': colorClass = 'border-destructive/20 text-destructive bg-destructive/10 animate-pulse'; break;
    }
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border uppercase tracking-wider whitespace-nowrap ${colorClass} ${className}`}>
      {riskLevel && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${status || riskLevel ? 'bg-current' : 'bg-white/50'}`}></span>}
      {children}
    </span>
  );
};

export default Badge;
