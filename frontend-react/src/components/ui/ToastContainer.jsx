import React from 'react';
import { useAppStore } from '../../store';
import { X, Info, CheckCircle, AlertTriangle } from 'lucide-react';

const ToastContainer = () => {
  const { notifications, removeNotification } = useAppStore();

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
      {notifications.map((n) => {
        let Icon = Info;
        let colorClass = 'border-primary/20 bg-primary/10 text-primary';
        
        if (n.type === 'success') {
          Icon = CheckCircle;
          colorClass = 'border-success/20 bg-success/10 text-success';
        } else if (n.type === 'error') {
          Icon = AlertTriangle;
          colorClass = 'border-destructive/20 bg-destructive/10 text-destructive';
        }
        
        return (
          <div key={n.id} className={`pointer-events-auto flex items-center gap-3 w-80 p-3 rounded-xl border glass-panel animate-in slide-in-from-right-8 duration-300 ${colorClass}`}>
            <Icon className="w-5 h-5 shrink-0" />
            <div className="flex-1 text-sm font-medium text-white/90">{n.message}</div>
            <button onClick={() => removeNotification(n.id)} className="shrink-0 p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10">
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ToastContainer;
