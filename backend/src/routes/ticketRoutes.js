import express from 'express';
import { TicketController } from '../controllers/TicketController.js';

const router = express.Router();
const controller = new TicketController();

router.post('/', controller.createTicket);
router.get('/', controller.getTickets);
router.get('/metrics', controller.getMetrics);
router.get('/:id', controller.getTicketById);
router.post('/:id/messages', controller.addMessage);
router.patch('/:id/status', controller.updateStatus);

export default router;
