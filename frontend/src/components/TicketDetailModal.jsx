import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { X, User, Mail, Calendar, ShieldCheck, CheckCircle2, RotateCcw, AlertTriangle } from 'lucide-react';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { ChatThread } from './ChatThread';
import { useTickets } from '../context/TicketContext';
import { formatDate } from '../utils/formatters';

export function TicketDetailModal() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  const { selectedTicket, isDetailOpen, setIsDetailOpen, updateStatus, addMessageToTicket, showToast } = useTickets();
  const [copied, setCopied] = useState(false);
  const [isSendingMessage, setIsSendingMessage] = useState(false);

  if (!isDetailOpen || !selectedTicket) return null;

  const handleCopy = () => {
    if (selectedTicket.aiResponse) {
      navigator.clipboard.writeText(selectedTicket.aiResponse);
      setCopied(true);
      showToast('AI response copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSendMessage = async (text) => {
    setIsSendingMessage(true);
    const senderRole = isAdminRoute ? 'admin' : 'user';
    try {
      await addMessageToTicket(selectedTicket._id, text, senderRole);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSendingMessage(false);
    }
  };

  const categoryVariantMap = {
    Technical: 'technical',
    Billing: 'billing',
    Account: 'account',
    General: 'general'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/50">
          <div className="flex items-center space-x-3">
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base font-bold text-slate-900">Support Ticket Details</h2>
                <Badge variant={categoryVariantMap[selectedTicket.category] || 'default'}>
                  {selectedTicket.category}
                </Badge>
                <Badge variant={selectedTicket.status === 'Open' ? 'open' : 'resolved'}>
                  {selectedTicket.status}
                </Badge>
              </div>
              <p className="text-xs text-slate-500 font-mono">ID: {selectedTicket._id}</p>
            </div>
          </div>

          <button
            onClick={() => setIsDetailOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {isAdminRoute && selectedTicket.aiError && (
            <div className="flex items-start space-x-3 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900">
              <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-xs space-y-1">
                <p className="font-bold text-amber-900">AI Service Warning / Error (Admin View)</p>
                <p className="text-amber-800">{selectedTicket.aiError}</p>
                <p className="text-amber-700 italic">
                  Note: A generic acknowledgment message ("Thank you for reaching out to us. Our agent will connect with you shortly.") was dispatched to the customer.
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center space-x-2.5">
              <User className="h-4 w-4 text-slate-400" />
              <div>
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Customer</p>
                <p className="text-sm font-semibold text-slate-800">{selectedTicket.customerName}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2.5">
              <Mail className="h-4 w-4 text-slate-400" />
              <div>
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Email</p>
                <p className="text-sm font-semibold text-slate-800 truncate max-w-[160px]">{selectedTicket.email}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2.5">
              <Calendar className="h-4 w-4 text-slate-400" />
              <div>
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Created Date</p>
                <p className="text-sm font-semibold text-slate-800">{formatDate(selectedTicket.createdAt)}</p>
              </div>
            </div>

            <div className="flex items-center space-x-2.5">
              <ShieldCheck className="h-4 w-4 text-teal-600" />
              <div>
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">AI Status</p>
                <div className="flex items-center space-x-1.5">
                  {selectedTicket.aiError ? (
                    <span className="text-xs font-semibold text-amber-700">Unconfigured / Error</span>
                  ) : (
                    <span className="text-sm font-bold text-teal-700">{selectedTicket.aiConfidence || 90}% Confidence</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Original Support Question</h3>
            </div>
            <div className="p-4 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-800 shadow-sm">
              {selectedTicket.question}
            </div>
          </div>

          <ChatThread
            ticket={selectedTicket}
            onSendMessage={handleSendMessage}
            isSending={isSendingMessage}
            onCopy={handleCopy}
            copied={copied}
            isAdminView={isAdminRoute}
          />
        </div>

        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-slate-50">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-slate-500">Ticket Status:</span>
            <Badge variant={selectedTicket.status === 'Open' ? 'open' : 'resolved'}>
              {selectedTicket.status}
            </Badge>
          </div>

          <div className="flex items-center space-x-3">
            {selectedTicket.status === 'Open' ? (
              <Button
                onClick={() => updateStatus(selectedTicket._id, 'Resolved')}
                className="bg-emerald-600 hover:bg-emerald-700 gap-1.5 text-xs"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Mark as Resolved</span>
              </Button>
            ) : (
              <Button
                onClick={() => updateStatus(selectedTicket._id, 'Open')}
                variant="outline"
                className="gap-1.5 text-xs"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Re-open Ticket</span>
              </Button>
            )}

            <Button onClick={() => setIsDetailOpen(false)} variant="secondary" className="text-xs">
              Close
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
