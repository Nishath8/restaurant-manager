import express from 'express';
import { createBooking, getBooking, deleteBooking, updateBooking } from '../controllers/bookingController';

const router = express.Router();

router.post('/', createBooking);
router.get('/:id', getBooking);
router.delete('/:id', deleteBooking);
router.patch('/:id', updateBooking);

export default router;
