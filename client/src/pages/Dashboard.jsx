import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard, User as UserIcon, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen p-6">
      <nav className="max-w-6xl mx-auto flex justify-between items-center mb-12">
        <div className="flex items-center gap-2 font-bold text-xl">
          <ShieldCheck className="text-primary" />
          <span>SecureApp</span>
        </div>
        <button 
          onClick={logout}
          className="flex items-center gap-2 text-text-muted hover:text-white transition-colors"
        >
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </nav>

      <main className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card mb-8"
        >
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <UserIcon size={40} />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Hello, {user?.name}!</h2>
              <p className="text-text-muted">{user?.email}</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 border-l-4 border-l-primary"
            >
              <h3 className="font-semibold text-lg mb-2">System Status {i}</h3>
              <p className="text-text-muted text-sm">
                Your account is fully secured with JWT authentication and persistent sessions.
              </p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
