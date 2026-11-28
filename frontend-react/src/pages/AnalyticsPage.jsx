import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../api';
import { Calendar } from 'lucide-react';

const AnalyticsPage = () => {
  const [forecast, setForecast] = useState([]);
  const [distribution, setDistribution] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [fcData, distData] = await Promise.all([
          api.get('/analytics/forecast'),
          api.get('/analytics/risk-distribution')
        ]);
        setForecast(fcData.data);
        setDistribution(distData.data);
      } catch (err) {
        console.error('Failed to load analytics', err);
      }
    };
    fetchData();
  }, []);

  const COLORS = {
    low: '#22c55e',     // success
    medium: '#eab308',  // warning 
    high: '#f97316',    // orange
    critical: '#ef4444' // destructive
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold">Analytics & Forecasting</h1>
          <p className="text-white/50 text-sm mt-1">Predictive AI models and risk distribution.</p>
        </div>
        <button className="btn btn-primary" onClick={() => {/* Simple client side PDF logic can be added */}}>
          <Calendar className="w-4 h-4" /> Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Forecast Chart */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl">
          <h2 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_theme(colors.primary)]"></span>
            24-Hour Transaction Forecast
          </h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecast} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorVol" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(191 97% 47%)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(191 97% 47%)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="hour" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(222 47% 8%)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="predicted_volume" name="Predicted Volume" stroke="hsl(191 97% 47%)" strokeWidth={3} fillOpacity={1} fill="url(#colorVol)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Distribution Donut chart */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col">
          <h2 className="text-xl font-display font-bold mb-2">Risk Distribution</h2>
          <p className="text-sm text-white/50 mb-6">Transactions grouped by AI risk level.</p>
          
          <div className="flex-1 min-h-[240px] relative flex flex-col items-center justify-center">
            {distribution.length > 0 ? (
              <>
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie
                      data={distribution}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="count"
                      stroke="none"
                    >
                      {distribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[entry.riskLevel.toLowerCase()]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(222 47% 8%)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                      itemStyle={{ color: '#fff', textTransform: 'capitalize' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                
                {/* Legend */}
                <div className="grid grid-cols-2 gap-2 w-full mt-4">
                  {distribution.map((entry, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[entry.riskLevel.toLowerCase()] }}></span>
                        <span className="text-xs text-white/50 capitalize">{entry.riskLevel}</span>
                      </div>
                      <span className="text-xs font-mono font-medium">{entry.count}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
               <div className="w-8 h-8 rounded-full bg-primary/20 animate-ping"></div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AnalyticsPage;
