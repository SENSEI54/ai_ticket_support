import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Copy, Check } from 'lucide-react';
import { Avatar } from './ui/Avatar';
import { Button } from './ui/Button';
import { formatRelativeTime } from '../utils/formatters';

export function ChatThread({ ticket, onSendMessage, isSending, onCopy, copied, isAdminView = false }) {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [ticket?.messages, isSending]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputText.trim() || isSending) return;
    const senderRole = isAdminView ? 'admin' : 'user';
    onSendMessage(inputText.trim(), senderRole);
    setInputText('');
  };

  if (!ticket) return null;

  return (
    <div className="flex flex-col h-[520px] bg-slate-50/60 rounded-xl border border-slate-200 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-slate-700">Chat Thread</span>
          <span className="text-[11px] text-slate-400">({ticket.messages?.length || 0} messages)</span>
        </div>

        {onCopy && (
          <Button onClick={onCopy} variant="outline" size="sm" className="h-7 text-xs gap-1">
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Copied' : 'Copy AI Response'}</span>
          </Button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {ticket.messages?.map((msg, index) => {
          const isUser = msg.sender === 'user';
          const isAdmin = msg.sender === 'admin';
          const isAi = msg.sender === 'ai';

          return (
            <div
              key={index}
              className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
            >
              <Avatar
                name={isUser ? ticket.customerName : isAdmin ? 'Support Admin' : 'AI Support'}
                isAi={isAi}
                isAdmin={isAdmin}
              />

              <div className={`max-w-[80%] flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                <div className="flex items-center space-x-2 mb-1 px-1">
                  <span className="text-xs font-semibold text-slate-700">
                    {isUser ? ticket.customerName : isAdmin ? 'Support Agent (Admin)' : 'AI Support Assistant'}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {formatRelativeTime(msg.timestamp)}
                  </span>
                </div>

                <div
                  className={`rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                    isUser
                      ? 'bg-teal-600 text-white rounded-tr-none'
                      : isAdmin
                      ? 'bg-slate-800 text-white rounded-tl-none'
                      : 'bg-white text-slate-800 border border-slate-200/90 rounded-tl-none'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            </div>
          );
        })}

        {isSending && (
          <div className="flex items-start space-x-3">
            <Avatar isAi={!isAdminView} isAdmin={isAdminView} />
            <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm">
              <div className="flex items-center space-x-2 text-slate-500 text-xs">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-teal-600" />
                <span className="font-medium text-teal-700">typing...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-slate-200 flex items-center space-x-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          disabled={isSending}
          placeholder={
            isAdminView
              ? 'Type admin message to send to customer...'
              : 'Ask a follow-up query...'
          }
          className="flex-1 h-10 px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all disabled:opacity-50"
        />
        <Button type="submit" disabled={!inputText.trim() || isSending} size="sm" className="h-10 px-4 gap-1.5">
          <span>Send</span>
          <Send className="h-3.5 w-3.5" />
        </Button>
      </form>
    </div>
  );
}
