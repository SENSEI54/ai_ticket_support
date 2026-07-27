import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TicketProvider } from './context/TicketContext';
import { CustomerPortal } from './pages/CustomerPortal';
import { AdminDashboard } from './pages/AdminDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <TicketProvider>
        <Routes>
          <Route path="/" element={<CustomerPortal />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </TicketProvider>
    </BrowserRouter>
  );
}
