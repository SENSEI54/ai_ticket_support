import React, { useState, useEffect } from 'react';
import { Plus, RefreshCw, MessageSquare, Check, Copy, AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card, CardContent } from '../components/ui/Card';
import { CreateTicketModal } from '../components/CreateTicketModal';
import { TicketDetailModal } from '../components/TicketDetailModal';
import { useTickets } from '../context/TicketContext';
import {
  getDeviceToken,
  generateAndSaveDeviceToken,
  setCustomDeviceToken,
  getDeviceTokenExpiryInfo
} from '../utils/deviceToken';
import { formatRelativeTime } from '../utils/formatters';

export function CustomerPortal() {
  const { tickets, fetchTickets, openTicketDetail, setIsCreateOpen, showToast, toastMessage } = useTickets();
  const [deviceToken, setDeviceToken] = useState('');
  const [tokenValidity, setTokenValidity] = useState('');
  const [editTokenInput, setEditTokenInput] = useState('');
  const [isEditingToken, setIsEditingToken] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const tok = getDeviceToken();
    setDeviceToken(tok);
    setEditTokenInput(tok);
    setTokenValidity(getDeviceTokenExpiryInfo());
  }, []);

  const handleRefreshToken = () => {
    const newTok = generateAndSaveDeviceToken(30);
    setDeviceToken(newTok);
    setEditTokenInput(newTok);
    setTokenValidity(getDeviceTokenExpiryInfo());
    fetchTickets();
    showToast('Generated new device token valid for 30 days');
  };

  const handleSaveCustomToken = () => {
    if (!editTokenInput.trim()) return;
    const saved = setCustomDeviceToken(editTokenInput.trim(), 30);
    setDeviceToken(saved);
    setTokenValidity(getDeviceTokenExpiryInfo());
    setIsEditingToken(false);
    fetchTickets();
    showToast('Device token updated successfully');
  };

  const handleCopyToken = () => {
    navigator.clipboard.writeText(deviceToken);
    setCopied(true);
    showToast('Device token copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const categoryVariantMap = {
    Technical: 'technical',
    Billing: 'billing',
    Account: 'account',
    General: 'general'
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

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

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Device Identification & Session Token</h2>
              <p className="text-xs text-slate-500 font-medium">
                This token uniquely identifies your current device to safely retrieve your recent support chats.
              </p>
            </div>
            <Badge variant="default" className="self-start sm:self-center font-mono text-xs py-1 px-3">
              Status: Active ({tokenValidity})
            </Badge>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2">
            {isEditingToken ? (
              <div className="flex-1 flex gap-2">
                <input
                  type="text"
                  value={editTokenInput}
                  onChange={(e) => setEditTokenInput(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder="Enter or paste device token..."
                />
                <Button onClick={handleSaveCustomToken} size="sm" className="text-xs">
                  Save
                </Button>
                <Button onClick={() => setIsEditingToken(false)} variant="outline" size="sm" className="text-xs">
                  Cancel
                </Button>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-between bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 font-mono text-xs text-slate-700">
                <span className="truncate">{deviceToken}</span>
                <div className="flex items-center space-x-1 ml-2">
                  <Button onClick={handleCopyToken} variant="ghost" size="sm" className="h-7 px-2 text-xs">
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  </Button>
                  <Button onClick={() => setIsEditingToken(true)} variant="ghost" size="sm" className="h-7 px-2 text-xs text-slate-500">
                    Edit
                  </Button>
                </div>
              </div>
            )}

            <Button onClick={handleRefreshToken} variant="outline" size="sm" className="gap-1.5 text-xs">
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Generate New Token</span>
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Your Support Chats</h2>
            <p className="text-xs text-slate-500">Recent support tickets created from this device token</p>
          </div>
          <Button onClick={() => setIsCreateOpen(true)} className="gap-2 text-xs">
            <Plus className="h-4 w-4" />
            <span>New Chat Ticket</span>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tickets.length === 0 ? (
            <div className="col-span-full bg-white p-8 rounded-xl border border-slate-200 text-center space-y-3">
              <p className="text-sm font-semibold text-slate-700">No support chats found for this device</p>
              <p className="text-xs text-slate-500">Click below to start a new support conversation with AI assistance.</p>
              <Button onClick={() => setIsCreateOpen(true)} size="sm" className="mt-2 text-xs gap-1.5">
                <Plus className="h-3.5 w-3.5" />
                <span>Create First Support Chat</span>
              </Button>
            </div>
          ) : (
            tickets.map((ticket) => (
              <Card
                key={ticket._id}
                className="hover:border-slate-300 transition-all cursor-pointer shadow-sm flex flex-col justify-between"
                onClick={() => openTicketDetail(ticket._id)}
              >
                <CardContent className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Badge variant={categoryVariantMap[ticket.category] || 'default'}>
                        {ticket.category}
                      </Badge>
                      {ticket.aiError && (
                        <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" title="AI Service Warning" />
                      )}
                    </div>
                    <Badge variant={ticket.status === 'Open' ? 'open' : 'resolved'}>
                      {ticket.status}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 line-clamp-2">
                      {ticket.question}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                      Latest: {ticket.aiResponse}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-400 font-medium">
                    <span>{formatRelativeTime(ticket.createdAt)}</span>
                    <span className="text-teal-600 font-semibold flex items-center gap-1">
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>View Thread ({ticket.messages?.length || 0})</span>
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </main>

      <CreateTicketModal />
      <TicketDetailModal />

      <footer className="border-t border-slate-200 bg-white py-3 mt-auto">
        <div className="mx-auto max-w-7xl px-4 text-center text-xs font-medium text-slate-400 sm:px-6 lg:px-8">
          Support Desk System &copy; 2026 Customer Desk
        </div>
      </footer>
    </div>
  );
}
