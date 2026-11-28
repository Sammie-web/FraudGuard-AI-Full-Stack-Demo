import React, { useEffect, useState } from 'react';
import { Activity, AlertTriangle, ArrowUpRight, DollarSign, ShieldAlert, ShieldCheck } from 'lucide-react';
import api from '../api';

const DashboardPage = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/dashboard/stats');
        setStats(data);
      } catch (err) {
        console.error('Failed to load stats', err);
      }
    };
    fetchStats();
  }, []);

  if (!stats) return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 rounded-full bg-primary/20 animate-ping"></div></div>;

  const KPIs = [
    { label: 'Today\'s Volume', value: `$${stats.todayVolume.toLocaleString()}`, icon: DollarSign, trend: '+12%', trendUp: true, color: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/20' },
    { label: 'Total Transactions', value: stats.todayTransactions.toLocaleString(), icon: Activity, trend: '+8%', trendUp: true, color: 'text-accent', bg: 'bg-accent/10', border: 'border-accent/20' },
    { label: 'Active Fraud Rate', value: `${(stats.fraudRate * 100).toFixed(2)}%`, icon: AlertTriangle, trend: '-0.3%', trendUp: false, color: 'text-success', bg: 'bg-success/10', border: 'border-success/20' },
    { label: 'Blocked Fraud', value: stats.blockedTransactions.toLocaleString(), icon: ShieldAlert, trend: 'Critical', trendUp: true, color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/20' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold">Dashboard</h1>
          <p className="text-white/50 text-sm mt-1">Real-time AI monitoring and metrics.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {KPIs.map((kpi, idx) => (
          <div key={idx} className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl border ${kpi.bg} ${kpi.border} ${kpi.color}`}>
                <kpi.icon className="w-6 h-6" />
              </div>
              <span className={`px-2 py-1 rounded-md text-xs font-bold ${kpi.trendUp && kpi.color !== 'text-success' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
                {kpi.trend}
              </span>
            </div>
            <div className="text-sm font-medium text-white/50 mb-1">{kpi.label}</div>
            <div className="text-3xl font-display font-bold">{kpi.value}</div>
            <div className={`absolute -right-8 -bottom-8 w-24 h-24 rounded-full blur-2xl opacity-20 transition-opacity group-hover:opacity-40 ${kpi.bg.replace('/10', '')}`}></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
          <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
            <ShieldCheck className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-display font-bold text-primary">AI Status Active</h2>
          </div>
          <p className="text-white/70 text-sm leading-relaxed mb-4">
            The neural network is actively scanning transactions across all endpoints. Next retraining cycle is scheduled in 14 hours.
          </p>
          <div className="flex items-center gap-2 text-sm text-primary font-medium hover:text-white transition-colors cursor-pointer w-max">
            View Training Logs <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
