import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { TicketAPI } from '../services/api';

const TicketContext = createContext(null);

export function TicketProvider({ children }) {
  const [tickets, setTickets] = useState([]);
  const [metrics, setMetrics] = useState({
    total: 0,
    open: 0,
    resolved: 0,
    byCategory: { Technical: 0, Billing: 0, Account: 0, General: 0 }
  });
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message, type = 'success') => {
    setToastMessage({ message, type, id: Date.now() });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const fetchMetrics = useCallback(async () => {
    try {
      const res = await TicketAPI.getMetrics();
      if (res.data.success) {
        setMetrics(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load metrics:', err);
    }
  }, []);

  const fetchTickets = useCallback(async () => {
    setLoading(true);
    try {
      const res = await TicketAPI.getTickets({
        search: searchQuery,
        category: categoryFilter,
        sort: sortOrder
      });
      if (res.data.success) {
        setTickets(res.data.data);
      }
    } catch (err) {
      showToast('Failed to load tickets', 'error');
    } finally {
      setLoading(false);
    }
  }, [searchQuery, categoryFilter, sortOrder]);

  useEffect(() => {
    fetchTickets();
    fetchMetrics();
  }, [fetchTickets, fetchMetrics]);

  const createTicket = async (ticketData) => {
    try {
      const res = await TicketAPI.createTicket(ticketData);
      if (res.data.success) {
        const newTicket = res.data.data;
        showToast('Support ticket created!');
        fetchTickets();
        fetchMetrics();
        setSelectedTicket(newTicket);
        setIsDetailOpen(true);
        return newTicket;
      }
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'Failed to submit ticket';
      showToast(errorMsg, 'error');
      throw new Error(errorMsg);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const res = await TicketAPI.updateStatus(id, status);
      if (res.data.success) {
        const updated = res.data.data;
        setTickets(prev => prev.map(t => t._id === id ? updated : t));
        if (selectedTicket && selectedTicket._id === id) {
          setSelectedTicket(updated);
        }
        fetchMetrics();
        showToast(`Ticket status updated to ${status}`);
      }
    } catch (err) {
      showToast('Failed to update status', 'error');
    }
  };

  const addMessageToTicket = async (id, content, sender = 'user') => {
    try {
      const res = await TicketAPI.addMessage(id, content, sender);
      if (res.data.success) {
        const updated = res.data.data;
        setTickets(prev => prev.map(t => t._id === id ? updated : t));
        if (selectedTicket && selectedTicket._id === id) {
          setSelectedTicket(updated);
        }
        return updated;
      }
    } catch (err) {
      showToast('Failed to send message', 'error');
      throw err;
    }
  };

  const openTicketDetail = async (id) => {
    try {
      const res = await TicketAPI.getTicketById(id);
      if (res.data.success) {
        setSelectedTicket(res.data.data);
        setIsDetailOpen(true);
      }
    } catch (err) {
      showToast('Could not load ticket details', 'error');
    }
  };

  return (
    <TicketContext.Provider
      value={{
        tickets,
        metrics,
        selectedTicket,
        setSelectedTicket,
        isCreateOpen,
        setIsCreateOpen,
        isDetailOpen,
        setIsDetailOpen,
        loading,
        searchQuery,
        setSearchQuery,
        categoryFilter,
        setCategoryFilter,
        sortOrder,
        setSortOrder,
        toastMessage,
        showToast,
        fetchTickets,
        createTicket,
        updateStatus,
        addMessageToTicket,
        openTicketDetail
      }}
    >
      {children}
    </TicketContext.Provider>
  );
}

export function useTickets() {
  const context = useContext(TicketContext);
  if (!context) {
    throw new Error('useTickets must be used within a TicketProvider');
  }
  return context;
}
