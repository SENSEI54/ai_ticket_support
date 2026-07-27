import { TicketRepository } from '../repositories/TicketRepository.js';
import { GeminiService } from './GeminiService.js';

export class TicketService {
  constructor() {
    this.ticketRepository = new TicketRepository();
  }

  async createTicket({ customerName, email, question, deviceToken }) {
    const aiAnalysis = await GeminiService.generateInitialTicketAnalysis(customerName, question);

    const userMessage = {
      sender: 'user',
      content: question,
      timestamp: new Date()
    };

    const aiMessage = {
      sender: 'ai',
      content: aiAnalysis.response,
      timestamp: new Date()
    };

    const ticketData = {
      deviceToken,
      customerName,
      email,
      question,
      category: aiAnalysis.category,
      aiResponse: aiAnalysis.response,
      aiConfidence: aiAnalysis.confidence,
      aiError: aiAnalysis.error,
      status: 'Open',
      messages: [userMessage, aiMessage]
    };

    return await this.ticketRepository.create(ticketData);
  }

  async getAllTickets(queryParams) {
    return await this.ticketRepository.findAll(queryParams);
  }

  async getTicketById(id) {
    const ticket = await this.ticketRepository.findById(id);
    if (!ticket) {
      const error = new Error('Ticket not found');
      error.statusCode = 404;
      throw error;
    }
    return ticket;
  }

  async addMessageToTicket(id, { content, sender = 'user' }) {
    const ticket = await this.getTicketById(id);

    if (sender === 'admin') {
      const adminMessage = {
        sender: 'admin',
        content,
        timestamp: new Date()
      };
      return await this.ticketRepository.addMessage(id, adminMessage, null, null);
    }

    const userMessage = {
      sender: 'user',
      content,
      timestamp: new Date()
    };

    await this.ticketRepository.addMessage(id, userMessage, null, null);

    const updatedHistory = [...(ticket.messages || []), userMessage];
    const aiResult = await GeminiService.generateThreadReply(ticket.customerName, updatedHistory, content);

    const aiMessage = {
      sender: 'ai',
      content: aiResult.text,
      timestamp: new Date()
    };

    const updatedTicket = await this.ticketRepository.addMessage(id, aiMessage, aiResult.error, aiResult.category);
    return updatedTicket;
  }

  async updateTicketStatus(id, status) {
    if (!['Open', 'Resolved'].includes(status)) {
      const error = new Error('Invalid status value. Must be Open or Resolved.');
      error.statusCode = 400;
      throw error;
    }

    const updated = await this.ticketRepository.updateStatus(id, status);
    if (!updated) {
      const error = new Error('Ticket not found');
      error.statusCode = 404;
      throw error;
    }
    return updated;
  }

  async getMetrics() {
    return await this.ticketRepository.getMetrics();
  }
}
