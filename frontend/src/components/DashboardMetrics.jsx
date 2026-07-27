import React from 'react';
import { Cpu, CreditCard, UserCheck, HelpCircle } from 'lucide-react';
import { Card, CardContent } from './ui/Card';
import { useTickets } from '../context/TicketContext';

export function DashboardMetrics() {
  const { metrics } = useTickets();

  const tagCards = [
    {
      title: 'Technical Issue',
      value: metrics.byCategory?.Technical || 0,
      icon: Cpu,
      color: 'text-teal-700',
      bgColor: 'bg-teal-50'
    },
    {
      title: 'Billing & Payments',
      value: metrics.byCategory?.Billing || 0,
      icon: CreditCard,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Account & Auth',
      value: metrics.byCategory?.Account || 0,
      icon: UserCheck,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50'
    },
    {
      title: 'General Inquiry',
      value: metrics.byCategory?.General || 0,
      icon: HelpCircle,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    }
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mb-6">
      {tagCards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <Card key={idx} className="border border-slate-200/80 bg-white hover:border-slate-300 transition-shadow shadow-sm">
            <CardContent className="p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between space-x-2">
                <span className="text-xs font-semibold text-slate-500 truncate">{card.title}</span>
                <div className={`p-1.5 rounded-lg ${card.bgColor}`}>
                  <Icon className={`h-4 w-4 ${card.color}`} />
                </div>
              </div>
              <div className="mt-3">
                <span className="text-2xl font-bold tracking-tight text-slate-900">{card.value}</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
