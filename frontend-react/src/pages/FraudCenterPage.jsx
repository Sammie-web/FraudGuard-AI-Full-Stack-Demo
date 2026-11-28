import React, { useEffect, useState } from 'react';
import api from '../api';
import Badge from '../components/ui/Badge';
import { Download, FileText, CheckCircle2, ShieldAlert } from 'lucide-react';
import { exportToCSV, exportToPDF } from '../utils/export';

const FraudCenterPage = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const { data } = await api.get('/admin/alerts');
      setAlerts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleResolve = async (id) => {
    try {
      await api.patch(`/admin/alerts/${id}/resolve`);
      // fade out animation handled by filtering out state
      setAlerts(prev => prev.filter(a => a.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleExportCSV = () => {
    const formatted = alerts.map(a => ({
      AlertID: a.id,
      TXID: a.transaction?.id,
      Merchant: a.transaction?.merchant,
      RiskLevel: a.risk_level,
      Notes: a.notes,
      Date: new Date(a.created_at).toLocaleString()
    }));
    exportToCSV(formatted, 'Active_Fraud_Alerts');
  };

  const handleExportPDF = () => {
    const cols = [
      { key: 'id', label: 'Alert ID' },
      { key: 'tx_merchant', label: 'Merchant' },
      { key: 'risk_level', label: 'Severity' },
      { key: 'notes', label: 'Notes' }
    ];
    const data = alerts.map(a => ({
      ...a,
      tx_merchant: a.transaction?.merchant || 'N/A'
    }));
    exportToPDF(data, cols, 'Fraud_Alerts_Report');
  };

  const summary = {
    total: alerts.length,
    critical: alerts.filter(a => a.risk_level === 'Critical').length,
    high: alerts.filter(a => a.risk_level === 'High').length
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Fraud Alert Center</h1>
          <p className="text-white/50 text-sm mt-1">Resolve and manage active system flags.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleExportCSV} className="btn border border-white/10 hover:bg-white/5">
            <Download className="w-4 h-4" /> CSV
          </button>
          <button onClick={handleExportPDF} className="btn border border-white/10 hover:bg-white/5">
            <FileText className="w-4 h-4" /> PDF
          </button>
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 p-4 rounded-xl flex gap-6 text-sm">
        <span className="font-medium text-white">{summary.total} Unresolved</span>
        <span className="text-destructive font-semibold">{summary.critical} Critical</span>
        <span className="text-orange-500 font-semibold">{summary.high} High</span>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="p-12 text-center text-white/50 animate-pulse bg-white/5 rounded-2xl">Loading active alerts...</div>
        ) : alerts.length === 0 ? (
          <div className="p-16 flex flex-col items-center justify-center text-center glass-panel rounded-2xl">
            <div className="w-16 h-16 rounded-full bg-success/10 text-success flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold font-display mb-1">All Clear</h3>
            <p className="text-white/50 text-sm">No active fraud alerts require your attention.</p>
          </div>
        ) : (
          alerts.map(alert => (
            <div key={alert.id} className="glass-panel p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-300">
              <div className="flex gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${alert.risk_level === 'Critical' ? 'bg-destructive/20 text-destructive shadow-[0_0_15px_-3px_rgba(239,68,68,0.4)]' : 'bg-orange-500/20 text-orange-500'}`}>
                   <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                   <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-bold">Transaction tx_{alert.transaction_id}</h3>
                      <Badge riskLevel={alert.risk_level}>{alert.risk_level}</Badge>
                   </div>
                   <p className="text-sm text-white/60 mb-2">{alert.transaction?.merchant} • ${parseFloat(alert.transaction?.amount).toLocaleString()}</p>
                   <div className="text-xs bg-white/5 inline-block px-2 py-1 rounded text-white/50 border border-white/10">
                     {alert.notes}
                   </div>
                </div>
              </div>
              <div className="flex md:flex-col gap-2 shrink-0">
                 <button onClick={() => window.open(`/transactions/${alert.transaction_id}`, '_self')} className="btn border border-white/10 hover:bg-white/5">
                   Review Details
                 </button>
                 <button onClick={() => handleResolve(alert.id)} className="btn btn-primary sm:w-full">
                   Mark Resolved
                 </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FraudCenterPage;
