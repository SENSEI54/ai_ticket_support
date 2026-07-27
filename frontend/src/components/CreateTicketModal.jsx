import React, { useState } from 'react';
import { X, Loader2, Send } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { useTickets } from '../context/TicketContext';

export function CreateTicketModal() {
  const { isCreateOpen, setIsCreateOpen, createTicket } = useTickets();
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [question, setQuestion] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isCreateOpen) return null;

  const validate = () => {
    const errs = {};
    if (!customerName.trim()) errs.customerName = 'Customer name is required';
    if (!email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!question.trim()) errs.question = 'Support question is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await createTicket({ customerName, email, question });
      setCustomerName('');
      setEmail('');
      setQuestion('');
      setIsCreateOpen(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/50">
          <div>
            <h2 className="text-base font-bold text-slate-900">Submit Support Ticket</h2>
            <p className="text-xs text-slate-500">Auto-categorizes and routes your inquiry</p>
          </div>
          <button
            onClick={() => !isSubmitting && setIsCreateOpen(false)}
            disabled={isSubmitting}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Customer Name *</label>
            <Input
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g. Sarah Jenkins"
              disabled={isSubmitting}
              error={errors.customerName}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Email Address *</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. sarah.jenkins@company.com"
              disabled={isSubmitting}
              error={errors.email}
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700">Support Question *</label>
            <textarea
              rows={4}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Describe your issue or question in detail..."
              disabled={isSubmitting}
              className="flex w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:opacity-50 transition-all"
            />
            {errors.question && <p className="text-xs text-rose-500 font-medium">{errors.question}</p>}
          </div>

          {isSubmitting && (
            <div className="flex items-center space-x-3 p-3 rounded-lg bg-teal-50 border border-teal-200 text-teal-800 text-xs">
              <Loader2 className="h-4 w-4 animate-spin text-teal-600" />
              <div>
                <p className="font-semibold">Processing Support Request...</p>
                <p className="text-teal-600">Categorizing issue & logging ticket.</p>
              </div>
            </div>
          )}

          <div className="flex items-center justify-end space-x-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsCreateOpen(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="gap-2">
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Submit Ticket</span>
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
