import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import Badge from '../components/ui/Badge';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

const TransactionsPage = () => {
  const [data, setData] = useState({ data: [], current_page: 1, last_page: 1 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const fetchTxs = async (page = 1, searchQ = '') => {
    setLoading(true);
    try {
      const res = await api.get(`/transactions?page=${page}&search=${searchQ}`);
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      fetchTxs(1, search);
    }, 400);
    return () => clearTimeout(delay);
  }, [search]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-display font-bold">Transactions</h1>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
          <input 
            type="text" 
            placeholder="Search merchant..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white outline-none focus:border-primary/50"
          />
        </div>
      </div>

      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 border-b border-white/10">
              <tr>
                <th className="data-table-th">TX ID</th>
                <th className="data-table-th">Date</th>
                <th className="data-table-th">Merchant</th>
                <th className="data-table-th">Amount</th>
                <th className="data-table-th">Risk Level</th>
                <th className="data-table-th">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" className="text-center py-12 text-white/50 animate-pulse">Loading dataset...</td></tr>
              ) : data.data.length === 0 ? (
                <tr><td colSpan="6" className="text-center py-12 text-white/50">No transactions found.</td></tr>
              ) : (
                data.data.map((tx) => (
                  <tr 
                    key={tx.id} 
                    onClick={() => navigate(`/transactions/${tx.id}`)}
                    className="border-b border-white/5 hover:bg-white/5 cursor-pointer transition-colors"
                  >
                    <td className="data-table-td font-mono text-white/50">tx_{tx.id}</td>
                    <td className="data-table-td">{new Date(tx.created_at).toLocaleDateString()}</td>
                    <td className="data-table-td font-medium">
                      {tx.merchant} {tx.geo_mismatch && <span className="ml-2 px-1.5 py-0.5 rounded text-[10px] bg-destructive/20 text-destructive font-bold">GEO-MISMATCH</span>}
                    </td>
                    <td className="data-table-td font-mono">${parseFloat(tx.amount).toLocaleString()}</td>
                    <td className="data-table-td"><Badge riskLevel={tx.risk_level}>{tx.risk_level}</Badge></td>
                    <td className="data-table-td"><Badge status={tx.status}>{tx.status}</Badge></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs text-white/50">Page {data.current_page} of {data.last_page}</span>
          <div className="flex gap-2">
            <button 
              onClick={() => fetchTxs(data.current_page - 1, search)} 
              disabled={data.current_page === 1}
              className="p-1.5 rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-30"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => fetchTxs(data.current_page + 1, search)} 
              disabled={data.current_page === data.last_page}
              className="p-1.5 rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-30"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionsPage;
