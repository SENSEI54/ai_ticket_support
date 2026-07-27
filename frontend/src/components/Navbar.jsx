import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, User } from 'lucide-react';

export function Navbar() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-3">
          <Link to="/" className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <span>Support Desk</span>
            {isAdmin && (
              <span className="text-xs bg-slate-800 text-white px-2 py-0.5 rounded font-mono font-medium">
                Admin Portal
              </span>
            )}
          </Link>
        </div>

        <nav className="flex items-center space-x-2">
          {isAdmin ? (
            <Link
              to="/"
              className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-600 hover:text-teal-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-all"
            >
              <User className="h-3.5 w-3.5" />
              <span>Customer Desk</span>
            </Link>
          ) : (
            <Link
              to="/admin"
              className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-all"
            >
              <Shield className="h-3.5 w-3.5 text-slate-600" />
              <span>Admin Portal</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
