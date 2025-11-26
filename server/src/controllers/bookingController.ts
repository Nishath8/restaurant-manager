import { Request, Response } from 'express';
import { bookings, Booking } from '../data/store';


export const createBooking = (req: Request, res: Response) => {
    const { customerName, customerEmail, partySize, requestedTime } = req.body;

    const newBooking: Booking = {
        id: Math.random().toString(36).substring(7),
        customerName,
        customerEmail,
        partySize,
        requestedTime,
        status: 'confirmed',
    };

    bookings.push(newBooking);

    res.status(201).json(newBooking);
};

export const getBooking = (req: Request, res: Response) => {
    const { id } = req.params;
    const booking = bookings.find((b) => b.id === id);

    if (booking) {
        res.json(booking);
    } else {
        res.status(404).json({ message: 'Booking not found' });
    }
};

export const deleteBooking = (req: Request, res: Response) => {
    const { id } = req.params;
    const index = bookings.findIndex((b) => b.id === id);

    if (index !== -1) {
        bookings.splice(index, 1);
        res.status(204).send();
    } else {
        res.status(404).json({ message: 'Booking not found' });
    }
};

export const updateBooking = (req: Request, res: Response) => {
    const { id } = req.params;
    const booking = bookings.find((b) => b.id === id);

    if (booking) {
        const { status, partySize, requestedTime } = req.body;
        if (status) booking.status = status;
        if (partySize) booking.partySize = partySize;
        if (requestedTime) booking.requestedTime = requestedTime;
        res.json(booking);
    } else {
        res.status(404).json({ message: 'Booking not found' });
    }
};
