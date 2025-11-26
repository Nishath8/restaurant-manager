export interface Booking {
    id: string;
    customerName: string;
    customerEmail: string;
    partySize: number;
    requestedTime: string;
    status: 'confirmed' | 'pending' | 'cancelled';
}

// Initial mock data
export const bookings: Booking[] = [];
