import express from 'express';
import { getTables, getBookings, getAiSuggestion } from '../controllers/staffController';
import { authenticate } from '../middleware/authMiddleware';

const router = express.Router();

// Protect all staff routes
router.use(authenticate);

router.get('/tables', getTables);
router.get('/bookings', getBookings);
router.post('/ai/suggest', getAiSuggestion);

export default router;
