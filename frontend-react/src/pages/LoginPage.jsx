import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store';
import api from '../api';
import { Lock, Mail, ShieldCheck } from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail] = useState('alex.morgan@aegispay.io');
  const [password, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const login = useAuthStore(state => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const { data } = await api.post('/login', { email, password });
      login({ user: data.user, token: data.token });
      navigate('/');
    } catch (err) {
      console.error('Login Error:', err.response || err);
      setError(err.response?.data?.message || err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base relative overflow-hidden p-4">
      <div className="absolute w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl -top-48 -left-48 pointer-events-none"></div>
      
      <div className="glass-panel w-full max-w-md p-8 md:p-10 rounded-3xl relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent p-0.5 shadow-lg shadow-primary/20">
            <div className="w-full h-full bg-card rounded-[14px] flex items-center justify-center font-display font-bold text-2xl">AI</div>
          </div>
        </div>
        
        <div className="text-center mb-8">
          <h1 className="text-2xl font-display font-bold mb-2">Welcome Back</h1>
          <p className="text-sm text-white/50">Sign in to AegisPay FraudGuard AI Dashboard.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-white/70">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/5 border border-white/10 text-white focus:border-primary focus:ring-1 focus:ring-primary transition-colors outline-none"
                required
              />
            </div>
          </div>
          
          <div className="space-y-1">
            <label className="text-xs font-semibold text-white/70">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/5 border border-white/10 text-white focus:border-primary focus:ring-1 focus:ring-primary transition-colors outline-none"
                required
              />
            </div>
          </div>
          
          {error && <div className="text-xs text-destructive text-center">{error}</div>}

          <div className="pt-4">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full h-12 bg-gradient-to-r from-primary to-accent text-base rounded-xl font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-5 h-5" />
              {loading ? 'Authenticating...' : 'Secure Login'}
            </button>
          </div>
        </form>
        
        <div className="mt-6 text-center">
          <p className="text-xs text-white/40">Demo Mode: Credentials are pre-filled.</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
