import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuthStore, useAppStore } from '../store';
import { LayoutDashboard, Activity, AlertTriangle, PieChart, Repeat, Settings, LogOut, X } from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuthStore();
  const { sidebarOpen, setSidebarOpen } = useAppStore();
  const location = useLocation();

  // Close sidebar on mobile when navigating
  React.useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname, setSidebarOpen]);

  const links = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/live', icon: Activity, label: 'Live Feed' },
    { to: '/fraud-center', icon: AlertTriangle, label: 'Fraud Center' },
    { to: '/analytics', icon: PieChart, label: 'Analytics' },
    { to: '/transactions', icon: Repeat, label: 'Transactions' },
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-base/80 backdrop-blur-sm z-40 md:hidden animate-in fade-in" 
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar Panel */}
      <aside className={`flex flex-col fixed top-0 left-0 h-screen w-72 border-r border-white/10 bg-card/95 backdrop-blur-xl z-50 transition-transform duration-300 md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between h-16 md:h-20 px-6 md:px-8 border-b border-white/10 gap-3 shrink-0">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent p-0.5 shadow-lg shadow-primary/20">
               <div className="w-full h-full bg-card rounded-[10px] flex items-center justify-center font-display font-bold text-lg">AI</div>
             </div>
             <span className="font-display text-xl font-bold">FraudGuard</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden p-2 rounded-xl text-white/50 hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 py-8 px-4 overflow-y-auto">
          <div className="px-4 mb-4 text-xs font-semibold text-white/50 uppercase tracking-widest">Menu</div>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-xl font-medium text-sm transition-all w-full mb-1 ${
                  isActive 
                    ? 'bg-primary/10 text-primary border border-primary/20 shadow-inner' 
                    : 'text-white/50 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <link.icon className="w-5 h-5" />
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10 shrink-0">
          <div className="px-3 py-1 mb-2 inline-block rounded-lg text-xs font-semibold border bg-primary/10 text-primary border-primary/20 mx-4 uppercase">
            {user?.role || 'Admin'}
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/30 flex text-accent items-center justify-center shrink-0">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">{user?.name || 'Alex Morgan'}</div>
              <div className="text-xs text-white/50 truncate">{user?.email || 'alex@aegispay.io'}</div>
            </div>
            <button onClick={logout} className="text-white/50 hover:text-destructive p-1 transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
