import { TicketService } from '../services/TicketService.js';

export class TicketController {
  constructor() {
    this.ticketService = new TicketService();
  }

  createTicket = async (req, res, next) => {
    try {
      const { customerName, email, question, deviceToken } = req.body;
      const token = deviceToken || req.headers['x-device-token'];

      if (!customerName || !email || !question) {
        return res.status(400).json({
          success: false,
          error: 'Customer name, email address, and support question are required.'
        });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          error: 'Please provide a valid email address.'
        });
      }

      const ticket = await this.ticketService.createTicket({
        customerName,
        email,
        question,
        deviceToken: token
      });
      return res.status(201).json({
        success: true,
        data: ticket
      });
    } catch (error) {
      next(error);
    }
  };

  getTickets = async (req, res, next) => {
    try {
      const { category, search, sort, deviceToken } = req.query;
      const token = deviceToken || req.headers['x-device-token'];

      const tickets = await this.ticketService.getAllTickets({
        category,
        search,
        sort,
        deviceToken: token
      });
      return res.status(200).json({
        success: true,
        count: tickets.length,
        data: tickets
      });
    } catch (error) {
      next(error);
    }
  };

  getTicketById = async (req, res, next) => {
    try {
      const { id } = req.params;
      const ticket = await this.ticketService.getTicketById(id);
      return res.status(200).json({
        success: true,
        data: ticket
      });
    } catch (error) {
      next(error);
    }
  };

  addMessage = async (req, res, next) => {
    try {
      const { id } = req.params;
      const { content, sender } = req.body;

      if (!content || !content.trim()) {
        return res.status(400).json({
          success: false,
          error: 'Message content cannot be empty.'
        });
      }

      const updatedTicket = await this.ticketService.addMessageToTicket(id, {
        content,
        sender: sender || 'user'
      });
      return res.status(200).json({
        success: true,
        data: updatedTicket
      });
    } catch (error) {
      next(error);
    }
  };

  updateStatus = async (req, res, next) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!status) {
        return res.status(400).json({
          success: false,
          error: 'Status field is required.'
        });
      }

      const updatedTicket = await this.ticketService.updateTicketStatus(id, status);
      return res.status(200).json({
        success: true,
        data: updatedTicket
      });
    } catch (error) {
      next(error);
    }
  };

  getMetrics = async (req, res, next) => {
    try {
      const metrics = await this.ticketService.getMetrics();
      return res.status(200).json({
        success: true,
        data: metrics
      });
    } catch (error) {
      next(error);
    }
  };
}
