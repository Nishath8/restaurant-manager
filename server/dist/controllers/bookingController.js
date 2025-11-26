"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateBooking = exports.deleteBooking = exports.getBooking = exports.createBooking = void 0;
const store_1 = require("../data/store");
const createBooking = (req, res) => {
    const { customerName, customerEmail, partySize, requestedTime } = req.body;
    const newBooking = {
        id: Math.random().toString(36).substring(7),
        customerName,
        customerEmail,
        partySize,
        requestedTime,
        status: 'confirmed',
    };
    store_1.bookings.push(newBooking);
    res.status(201).json(newBooking);
};
exports.createBooking = createBooking;
const getBooking = (req, res) => {
    const { id } = req.params;
    const booking = store_1.bookings.find((b) => b.id === id);
    if (booking) {
        res.json(booking);
    }
    else {
        res.status(404).json({ message: 'Booking not found' });
    }
};
exports.getBooking = getBooking;
const deleteBooking = (req, res) => {
    const { id } = req.params;
    const index = store_1.bookings.findIndex((b) => b.id === id);
    if (index !== -1) {
        store_1.bookings.splice(index, 1);
        res.status(204).send();
    }
    else {
        res.status(404).json({ message: 'Booking not found' });
    }
};
exports.deleteBooking = deleteBooking;
const updateBooking = (req, res) => {
    const { id } = req.params;
    const booking = store_1.bookings.find((b) => b.id === id);
    if (booking) {
        const { status, partySize, requestedTime } = req.body;
        if (status)
            booking.status = status;
        if (partySize)
            booking.partySize = partySize;
        if (requestedTime)
            booking.requestedTime = requestedTime;
        res.json(booking);
    }
    else {
        res.status(404).json({ message: 'Booking not found' });
    }
};
exports.updateBooking = updateBooking;
