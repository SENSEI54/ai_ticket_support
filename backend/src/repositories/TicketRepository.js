import mongoose from 'mongoose';
import { Ticket } from '../models/Ticket.js';

class InMemoryTicketStore {
  constructor() {
    this.tickets = [];
  }

  create(ticketData) {
    const newTicket = {
      _id: `mem_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      ...ticketData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.tickets.unshift(newTicket);
    return newTicket;
  }

  findAll({ category, search, deviceToken, sort = 'newest' }) {
    let result = [...this.tickets];

    if (deviceToken) {
      result = result.filter(t => t.deviceToken === deviceToken);
    }

    if (category && category !== 'All') {
      result = result.filter(t => t.category.toLowerCase() === category.toLowerCase());
    }

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(t => 
        t.customerName.toLowerCase().includes(q) || 
        t.email.toLowerCase().includes(q)
      );
    }

    if (sort === 'oldest') {
      result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return result;
  }

  findById(id) {
    return this.tickets.find(t => t._id === id || t._id.toString() === id.toString()) || null;
  }

  addMessage(id, messageObj, aiError = null, newCategory = null) {
    const ticket = this.findById(id);
    if (!ticket) return null;
    ticket.messages.push(messageObj);
    ticket.aiResponse = messageObj.content;
    if (aiError !== null) {
      ticket.aiError = aiError;
    }
    if (newCategory) {
      ticket.category = newCategory;
    }
    ticket.updatedAt = new Date();
    return ticket;
  }

  updateStatus(id, status) {
    const ticket = this.findById(id);
    if (!ticket) return null;
    ticket.status = status;
    ticket.updatedAt = new Date();
    return ticket;
  }

  getMetrics() {
    const total = this.tickets.length;
    const open = this.tickets.filter(t => t.status === 'Open').length;
    const resolved = this.tickets.filter(t => t.status === 'Resolved').length;
    const byCategory = {
      Technical: this.tickets.filter(t => t.category === 'Technical').length,
      Billing: this.tickets.filter(t => t.category === 'Billing').length,
      Account: this.tickets.filter(t => t.category === 'Account').length,
      General: this.tickets.filter(t => t.category === 'General').length
    };

    return { total, open, resolved, byCategory };
  }
}

const memoryStore = new InMemoryTicketStore();

export class TicketRepository {
  static isMongoConnected() {
    return mongoose.connection.readyState === 1;
  }

  async create(data) {
    if (TicketRepository.isMongoConnected()) {
      return await Ticket.create(data);
    }
    return memoryStore.create(data);
  }

  async findAll({ category, search, deviceToken, sort = 'newest' }) {
    if (TicketRepository.isMongoConnected()) {
      const filter = {};
      if (deviceToken) {
        filter.deviceToken = deviceToken;
      }
      if (category && category !== 'All') {
        filter.category = category;
      }
      if (search) {
        filter.$or = [
          { customerName: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ];
      }
      const sortOption = sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };
      return await Ticket.find(filter).sort(sortOption).lean();
    }
    return memoryStore.findAll({ category, search, deviceToken, sort });
  }

  async findById(id) {
    if (TicketRepository.isMongoConnected()) {
      return await Ticket.findById(id).lean();
    }
    return memoryStore.findById(id);
  }

  async addMessage(id, messageObj, aiError = null, newCategory = null) {
    if (TicketRepository.isMongoConnected()) {
      const setDoc = { aiResponse: messageObj.content };
      if (aiError !== null) {
        setDoc.aiError = aiError;
      }
      if (newCategory) {
        setDoc.category = newCategory;
      }

      return await Ticket.findByIdAndUpdate(
        id,
        {
          $push: { messages: messageObj },
          $set: setDoc
        },
        { new: true }
      ).lean();
    }
    return memoryStore.addMessage(id, messageObj, aiError, newCategory);
  }

  async updateStatus(id, status) {
    if (TicketRepository.isMongoConnected()) {
      return await Ticket.findByIdAndUpdate(
        id,
        { status },
        { new: true }
      ).lean();
    }
    return memoryStore.updateStatus(id, status);
  }

  async getMetrics() {
    if (TicketRepository.isMongoConnected()) {
      const total = await Ticket.countDocuments();
      const open = await Ticket.countDocuments({ status: 'Open' });
      const resolved = await Ticket.countDocuments({ status: 'Resolved' });
      const categories = ['Technical', 'Billing', 'Account', 'General'];
      const byCategory = {};
      for (const cat of categories) {
        byCategory[cat] = await Ticket.countDocuments({ category: cat });
      }
      return { total, open, resolved, byCategory };
    }
    return memoryStore.getMetrics();
  }
}
