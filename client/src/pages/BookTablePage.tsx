import React, { useState, useEffect } from 'react';
import { CalendarDays, Users, Mail, User, Clock, Check, Loader2 } from 'lucide-react';
import { api } from '../services/api';

const BookTablePage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        partySize: '2',
    });

    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [dates, setDates] = useState<Date[]>([]);

    // Generate next 14 days
    useEffect(() => {
        const nextDates = [];
        const today = new Date();
        for (let i = 0; i < 14; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            nextDates.push(date);
        }
        setDates(nextDates);
        setSelectedDate(nextDates[0]); // Default to today
    }, []);

    // Generate time slots (5:00 PM to 10:00 PM, every 30 mins)
    const timeSlots = [
        '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
        '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM'
    ];

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedDate || !selectedTime) {
            alert('Please select a date and time.');
            return;
        }

        setLoading(true);
        try {
            const bookingData = {
                ...formData,
                date: selectedDate.toLocaleDateString(),
                time: selectedTime,
                requestedTime: `${selectedDate.toLocaleDateString()} ${selectedTime}` // Backend expects requestedTime
            };

            await api.post('/bookings', bookingData);
            alert(`Booking confirmed for ${bookingData.date} at ${bookingData.time}!`);
            // Reset form or redirect
            setFormData({ name: '', email: '', partySize: '2' });
            setSelectedDate(null);
            setSelectedTime(null);
        } catch (error: any) {
            console.error('Booking failed:', error);
            alert(error.message || 'Failed to create booking');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const formatDateDisplay = (date: Date) => {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        if (date.toDateString() === today.toDateString()) return 'Today';
        if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';

        return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    };

    return (
        <div className="w-full max-w-[1920px] mx-auto p-4 sm:p-6 lg:p-8">
            <div className="text-center mb-10">
                <h2 className="text-4xl font-bold tracking-tight">Reserve Your Table</h2>
                <p className="text-gray-400 mt-3 text-lg">Experience fine dining with AI-powered hospitality.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Date & Time Selection */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Date Selection */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-semibold flex items-center gap-2">
                            <CalendarDays className="w-5 h-5 text-primary" /> Select Date
                        </h3>
                        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
                            {dates.map((date) => {
                                const isSelected = selectedDate?.toDateString() === date.toDateString();
                                return (
                                    <button
                                        key={date.toISOString()}
                                        type="button"
                                        onClick={() => setSelectedDate(date)}
                                        className={`flex-shrink-0 min-w-[100px] p-3 rounded-xl border transition-all ${isSelected
                                            ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20'
                                            : 'bg-card border-border hover:border-primary/50 text-gray-400 hover:text-white'
                                            }`}
                                    >
                                        <div className="text-xs font-medium opacity-80 uppercase tracking-wider">
                                            {date.toLocaleDateString('en-US', { weekday: 'short' })}
                                        </div>
                                        <div className="text-lg font-bold mt-1">
                                            {formatDateDisplay(date) === 'Today' || formatDateDisplay(date) === 'Tomorrow'
                                                ? formatDateDisplay(date)
                                                : date.getDate()}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Time Selection */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-semibold flex items-center gap-2">
                            <Clock className="w-5 h-5 text-primary" /> Select Time
                        </h3>
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                            {timeSlots.map((time) => {
                                const isSelected = selectedTime === time;
                                return (
                                    <button
                                        key={time}
                                        type="button"
                                        onClick={() => setSelectedTime(time)}
                                        className={`py-2 px-4 rounded-lg border text-sm font-medium transition-all ${isSelected
                                            ? 'bg-primary border-primary text-white shadow-md'
                                            : 'bg-card border-border hover:border-primary/50 text-gray-300 hover:text-white'
                                            }`}
                                    >
                                        {time}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Right Column: User Details Form */}
                <div className="bg-card border border-border rounded-2xl p-6 h-fit sticky top-24 shadow-xl">
                    <h3 className="text-xl font-semibold mb-6">Guest Details</h3>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                <User className="w-4 h-4" /> Full Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                required
                                className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                <Mail className="w-4 h-4" /> Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                required
                                className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                placeholder="email@domain.com"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                                <Users className="w-4 h-4" /> Party Size
                            </label>
                            <select
                                name="partySize"
                                className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all appearance-none"
                                value={formData.partySize}
                                onChange={handleChange}
                            >
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                                    <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                                ))}
                            </select>
                        </div>

                        <div className="pt-4 border-t border-border mt-6">
                            <div className="flex justify-between text-sm text-gray-400 mb-2">
                                <span>Date</span>
                                <span className="text-white font-medium">
                                    {selectedDate ? selectedDate.toLocaleDateString() : 'Select a date'}
                                </span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-400 mb-6">
                                <span>Time</span>
                                <span className="text-white font-medium">
                                    {selectedTime || 'Select a time'}
                                </span>
                            </div>

                            <button
                                type="submit"
                                disabled={!selectedDate || !selectedTime || loading}
                                className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${selectedDate && selectedTime && !loading
                                    ? 'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 transform hover:scale-[1.02]'
                                    : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                                    }`}
                            >
                                {loading ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : selectedDate && selectedTime ? (
                                    <>Confirm Booking <Check className="w-5 h-5" /></>
                                ) : (
                                    'Complete Selection'
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default BookTablePage;
