import React from 'react';
import { Search, Bell, Menu } from 'lucide-react';
import { useAuthStore, useAppStore } from '../store';

const Header = () => {
  const { user } = useAuthStore();
  const toggleSidebar = useAppStore(state => state.toggleSidebar);

  return (
    <header className="h-16 md:h-20 flex items-center justify-between px-4 md:px-8 border-b border-white/10 bg-base/80 backdrop-blur-md sticky top-0 z-30">
      <div className="flex items-center gap-3 flex-1">
        <button onClick={toggleSidebar} className="p-2 -ml-2 rounded-xl text-white/50 hover:bg-white/10 hover:text-white md:hidden">
          <Menu className="w-5 h-5" />
        </button>
        
        <div className="relative w-full max-w-md hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
          <input 
            type="text" 
            placeholder="Search transactions, users..." 
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/50 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        <div className="hidden sm:flex items-center gap-2 text-sm font-medium text-success mr-2">
          <div className="relative w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-success opacity-75 animate-ping"></span>
            <span className="relative block w-2 h-2 rounded-full bg-success"></span>
          </div>
          System Status: Optimal
        </div>
        
        <div className="w-px h-8 bg-white/10 hidden sm:block"></div>
        
        <button className="relative p-2 rounded-full text-white/50 hover:text-white hover:bg-white/5 transition-all">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full border border-base"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
