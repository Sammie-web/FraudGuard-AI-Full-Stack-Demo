import React, { useState } from 'react';
import Modal from '../components/ui/Modal';
import api from '../api';
import { useAppStore } from '../store';
import { ShieldAlert } from 'lucide-react';

const TwoFactorModal = ({ isOpen, onClose, onSuccess }) => {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const addNotification = useAppStore(state => state.addNotification);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/verify-2fa', { otp });
      addNotification('Transaction approved after 2FA.', 'success');
      onSuccess();
    } catch (err) {
      setError('Invalid code. Please try again.');
      addNotification('Transaction blocked pending 2FA verification.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Security Verification Required">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-destructive/10 text-destructive flex items-center justify-center animate-pulse">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <div>
          <h3 className="text-lg font-bold">High Risk Action Detected</h3>
          <p className="text-sm text-white/60 max-w-sm mt-1">
            This transaction has been flagged as Critical. Please enter your 6-digit authenticator code to proceed.
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="w-full max-w-xs mt-4">
          <input
            type="text"
            maxLength={6}
            value={otp}
            onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
            placeholder="000000"
            className="w-full text-center text-3xl tracking-[1em] font-mono py-3 bg-white/5 border border-white/10 rounded-xl outline-none focus:border-primary/50 text-white"
            autoFocus
          />
          {error && <div className="text-destructive text-sm mt-2">{error}</div>}
          <button 
            type="submit" 
            disabled={otp.length !== 6 || loading}
            className="btn btn-primary w-full mt-6"
          >
            {loading ? 'Verifying...' : 'Verify Authenticator Code'}
          </button>
        </form>
        <p className="text-xs text-white/40 mt-4">(Demo Code: 123456)</p>
      </div>
    </Modal>
  );
};

export default TwoFactorModal;
