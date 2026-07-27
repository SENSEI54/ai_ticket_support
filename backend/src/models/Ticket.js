import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  sender: {
    type: String,
    enum: ['user', 'ai', 'admin'],
    required: true
  },
  content: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

const ticketSchema = new mongoose.Schema(
  {
    deviceToken: {
      type: String,
      index: true
    },
    customerName: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true
    },
    question: {
      type: String,
      required: [true, 'Support question is required']
    },
    category: {
      type: String,
      enum: ['Technical', 'Billing', 'Account', 'General'],
      default: 'General'
    },
    aiResponse: {
      type: String,
      default: ''
    },
    aiError: {
      type: String,
      default: null
    },
    status: {
      type: String,
      enum: ['Open', 'Resolved'],
      default: 'Open'
    },
    aiConfidence: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    messages: [messageSchema]
  },
  {
    timestamps: true
  }
);

export const Ticket = mongoose.model('Ticket', ticketSchema);
