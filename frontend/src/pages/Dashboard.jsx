import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { DashboardMetrics } from '../components/DashboardMetrics';
import { TicketTable } from '../components/TicketTable';
import { CustomerPortal } from './CustomerPortal';
import { CreateTicketModal } from '../components/CreateTicketModal';
import { TicketDetailModal } from '../components/TicketDetailModal';
import { useTickets } from '../context/TicketContext';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export function Dashboard() {
  const { toastMessage } = useTickets();
  const [activeView, setActiveView] = useState('customer');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar activeView={activeView} setActiveView={setActiveView} />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        {toastMessage && (
          <div
            className={`fixed top-4 right-4 z-50 flex items-center space-x-3 px-4 py-3 rounded-xl shadow-lg border transition-all animate-in slide-in-from-top-2 duration-300 ${
              toastMessage.type === 'error'
                ? 'bg-rose-50 border-rose-200 text-rose-800'
                : 'bg-emerald-50 border-emerald-200 text-emerald-800'
            }`}
          >
            {toastMessage.type === 'error' ? (
              <AlertCircle className="h-5 w-5 text-rose-600" />
            ) : (
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            )}
            <span className="text-sm font-semibold">{toastMessage.message}</span>
          </div>
        )}

        {activeView === 'customer' ? (
          <CustomerPortal />
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">All Tickets Operations</h1>
                <p className="text-xs text-slate-500 font-medium">
                  Manage and monitor customer tickets across all categories and statuses.
                </p>
              </div>
            </div>

            <DashboardMetrics />
            <TicketTable />
          </div>
        )}
      </main>

      <CreateTicketModal />
      <TicketDetailModal />

      <footer className="border-t border-slate-200 bg-white py-3 mt-auto">
        <div className="mx-auto max-w-7xl px-4 text-center text-xs font-medium text-slate-400 sm:px-6 lg:px-8">
          Support Desk System &copy; 2026
        </div>
      </footer>
    </div>
  );
}
