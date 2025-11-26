"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAiSuggestion = exports.getBookings = exports.getTables = void 0;
const getTables = (req, res) => {
    // Get current time
    const now = new Date();
    const currentHours = now.getHours();
    const currentMinutes = now.getMinutes();
    const currentTimeInMinutes = currentHours * 60 + currentMinutes;
    // Filter for active bookings (assuming 90 min duration)
    // For this demo, we assume all bookings are for "today" since we only store time string
    const activeBookings = store_1.bookings.filter(b => {
        if (b.status !== 'confirmed')
            return false;
        const [hours, mins] = b.requestedTime.split(':').map(Number);
        const bookingTimeInMinutes = hours * 60 + mins;
        // Check if current time is within 90 mins after booking start
        return currentTimeInMinutes >= bookingTimeInMinutes &&
            currentTimeInMinutes < (bookingTimeInMinutes + 90);
    });
    // Generate tables based on active bookings
    // We'll map active bookings to the first N tables
    const tables = Array.from({ length: 8 }, (_, i) => {
        const activeBooking = activeBookings[i]; // Simple assignment: Booking 1 -> Table 1
        if (activeBooking) {
            // Calculate session start time for the UI timer
            // We construct a Date object for today at the booking time
            const sessionStart = new Date();
            const [h, m] = activeBooking.requestedTime.split(':').map(Number);
            sessionStart.setHours(h, m, 0, 0);
            return {
                id: i + 1,
                status: 'occupied',
                seats: activeBooking.partySize,
                sessionStartTime: sessionStart.toISOString()
            };
        }
        else {
            return {
                id: i + 1,
                status: 'available',
                seats: 4,
                sessionStartTime: null
            };
        }
    });
    res.json(tables);
};
exports.getTables = getTables;
const store_1 = require("../data/store");
const getBookings = (req, res) => {
    // Return shared bookings list
    // Map to match the frontend expected structure if needed, or update frontend types.
    // Frontend expects: { id, customerName, time, partySize, status }
    // Our store has: { id, customerName, requestedTime, partySize, status }
    // Let's map requestedTime to time for compatibility
    const formattedBookings = store_1.bookings.map(b => (Object.assign(Object.assign({}, b), { time: b.requestedTime })));
    res.json(formattedBookings);
};
exports.getBookings = getBookings;
const getAiSuggestion = (req, res) => {
    res.json({
        suggestion: 'Based on current trends, expect a rush at 8 PM. Recommend preparing extra appetizers.',
    });
};
exports.getAiSuggestion = getAiSuggestion;
