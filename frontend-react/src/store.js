import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('auth_token') || null,
  login: (data) => {
    localStorage.setItem('auth_token', data.token);
    set({ user: data.user, token: data.token });
  },
  logout: () => {
    localStorage.removeItem('auth_token');
    set({ user: null, token: null });
  },
}));

export const useAppStore = create((set) => ({
  loading: false,
  setLoading: (loading) => set({ loading }),
  
  sidebarOpen: false,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (isOpen) => set({ sidebarOpen: isOpen }),
  
  notifications: [],
  addNotification: (message, type = 'info') => 
    set((state) => ({ 
      notifications: [...state.notifications, { id: Date.now(), message, type }] 
    })),
  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter(n => n.id !== id)
    }))
}));
