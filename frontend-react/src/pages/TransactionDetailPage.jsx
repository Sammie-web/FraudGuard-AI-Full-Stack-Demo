import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import Badge from '../components/ui/Badge';
import FraudScoreBar from '../components/ui/FraudScoreBar';
import TwoFactorModal from '../modals/TwoFactorModal';
import { ChevronLeft, Key, User, Activity, MapPin } from 'lucide-react';

const TransactionDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tx, setTx] = useState(null);
  const [show2FA, setShow2FA] = useState(false);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const fetchTx = async () => {
      try {
        const { data } = await api.get(`/transactions/${id}`);
        setTx(data);
        if ((data.risk_level === 'High' || data.risk_level === 'Critical') && !verified) {
          setShow2FA(true);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchTx();
  }, [id, verified]);

  if (!tx) return <div className="p-12 text-center text-white/50 animate-pulse">Loading transaction graph...</div>;

  const indicators = typeof tx.risk_indicators === 'string' ? JSON.parse(tx.risk_indicators) : tx.risk_indicators;

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in slide-in-from-bottom-4 fade-in duration-500">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm font-medium">
        <ChevronLeft className="w-4 h-4" /> Back to transactions
      </button>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
           <div className="flex items-center gap-3 mb-2">
             <h1 className="text-3xl font-display font-bold">Transaction {tx.id}</h1>
             <Badge status={tx.status}>{tx.status}</Badge>
           </div>
           <p className="text-white/50 text-sm">{new Date(tx.created_at).toLocaleString()}</p>
        </div>
        <div className="text-3xl font-mono font-bold">${parseFloat(tx.amount).toLocaleString()}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="glass-panel p-6 rounded-2xl">
            <h3 className="font-bold font-display text-lg mb-4 flex items-center gap-2"><User className="w-5 h-5 text-primary" /> Merchant & Activity</h3>
            <div className="grid grid-cols-2 gap-y-6 gap-x-4">
               <div>
                 <div className="text-xs text-white/50 mb-1">Merchant Name</div>
                 <div className="font-medium text-[15px]">{tx.merchant}</div>
               </div>
               <div>
                 <div className="text-xs text-white/50 mb-1">Category</div>
                 <div className="font-medium text-[15px]">{tx.category}</div>
               </div>
               <div>
                 <div className="text-xs text-white/50 mb-1">Location / Region</div>
                 <div className="font-medium text-[15px] flex items-center gap-2">
                   {tx.transaction_region} 
                   {tx.geo_mismatch && <span className="bg-destructive/20 text-destructive text-[10px] px-1.5 py-0.5 rounded font-bold uppercase border border-destructive/20">Mismatch</span>}
                 </div>
               </div>
               <div>
                 <div className="text-xs text-white/50 mb-1">User ID</div>
                 <div className="font-mono text-sm text-white/70">usr_{tx.user_id}</div>
               </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-1 border border-accent/20 bg-accent/5 rounded-2xl shadow-[0_10px_15px_-3px_rgba(99,102,241,0.05)] overflow-hidden">
           <div className="bg-accent/10 p-5 font-bold font-display text-accent flex items-center gap-2 border-b border-accent/20">
             <Activity className="w-5 h-5" /> AI Analysis
           </div>
           <div className="p-5 flex flex-col items-center">
             <div className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-1">Fraud Score</div>
             <div className="text-5xl font-display font-bold my-2">{tx.fraud_score}</div>
             <div className="w-full mt-4 bg-base p-4 rounded-xl border border-white/5">
                <FraudScoreBar score={tx.fraud_score} />
             </div>
           </div>

           {(indicators && indicators.length > 0) && (
              <div className="px-5 pb-5">
                <div className="text-sm font-semibold mb-3">Risk Indicators</div>
                <ul className="space-y-2">
                  {indicators.map((ind, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm bg-orange-500/10 text-white/90 p-2 rounded-lg border border-orange-500/10">
                       <span className="w-1.5 h-1.5 mt-1.5 rounded-full bg-orange-500 shrink-0"></span> {ind}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-4 border-t border-white/10 text-xs font-medium text-white/60">
                   AI Confidence: {tx.risk_level} — {indicators.length} risk indicators detected
                </div>
              </div>
           )}
        </div>
      </div>

      <TwoFactorModal 
        isOpen={show2FA} 
        onClose={() => setShow2FA(false)} 
        onSuccess={() => {
          setShow2FA(false);
          setVerified(true);
        }}
      />
    </div>
  );
};

export default TransactionDetailPage;
