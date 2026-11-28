import React, { useEffect, useState } from 'react';
import api from '../api';
import Badge from '../components/ui/Badge';
import { Radio } from 'lucide-react';

const LiveFeedPage = () => {
  const [feed, setFeed] = useState([]);

  useEffect(() => {
    const fetchLive = async () => {
      try {
        const { data } = await api.get('/transactions/live');
        // Prepend new transactions, ensuring no duplicates based on ID, and keep top 20
        setFeed(prev => {
          const newMap = new Map(data.map(item => [item.id, item]));
          prev.forEach(item => {
            if (!newMap.has(item.id)) {
              newMap.set(item.id, item);
            }
          });
          // Sort by latest created_at
          const merged = Array.from(newMap.values()).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
          return merged.slice(0, 20);
        });
      } catch (err) {
        console.error('Feed failed', err);
      }
    };

    fetchLive();
    const interval = setInterval(fetchLive, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-success/10 text-success flex items-center justify-center">
          <Radio className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-display font-bold">Live Transaction Feed</h1>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
            </span>
          </div>
          <p className="text-white/50 text-sm">Real-time stream, refreshes every 5s.</p>
        </div>
      </div>

      <div className="space-y-3">
        {feed.map((tx, idx) => (
          <div 
            key={tx.id} 
            className="glass-panel p-4 rounded-xl flex items-center justify-between border-l-4 transition-all duration-500 animate-in slide-in-from-top-4 fade-in"
            style={{ borderLeftColor: tx.risk_level === 'Critical' ? '#ef4444' : tx.risk_level === 'High' ? '#f97316' : tx.risk_level === 'Medium' ? '#eab308' : '#22c55e' }}
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-bold text-white/70 shadow-inner">
                {tx.merchant.charAt(0)}
              </div>
              <div>
                <div className="font-semibold text-sm">
                  {tx.merchant} <span className="text-white/30 mx-1">/</span> <span className="font-mono text-xs text-white/50">tx_{tx.id}</span>
                </div>
                <div className="text-xs text-white/40 mt-1 flex items-center gap-2">
                  {new Date(tx.created_at).toLocaleTimeString()} · {tx.transaction_region}
                  {tx.geo_mismatch && <span className="text-destructive font-semibold">GEO MISMATCH</span>}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="font-bold font-mono">${parseFloat(tx.amount).toLocaleString()}</div>
              </div>
              <div className="w-24 text-right">
                <Badge riskLevel={tx.risk_level}>{tx.risk_level}</Badge>
              </div>
              <div className="w-24 text-right">
                 <Badge status={tx.status}>{tx.status}</Badge>
              </div>
            </div>
          </div>
        ))}
        {feed.length === 0 && (
           <div className="p-8 text-center text-white/50 animate-pulse">
             Listening to stream...
           </div>
        )}
      </div>
    </div>
  );
};

export default LiveFeedPage;
