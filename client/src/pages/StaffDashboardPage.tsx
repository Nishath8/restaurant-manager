import React, { useState, useEffect } from 'react';
import { LayoutGrid, List, Sparkles, Clock, LogOut, X, Check, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

import { useAuth } from '../context/AuthContext';

const StaffDashboardPage: React.FC = () => {
    const navigate = useNavigate();
    const { isAuthenticated, logout } = useAuth();
    const [activeTab, setActiveTab] = useState<'tables' | 'bookings' | 'ai'>('tables');
    const [tables, setTables] = useState<any[]>([]);
    const [bookings, setBookings] = useState<any[]>([]);
    const [aiSuggestion, setAiSuggestion] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    // Auth Check
    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/login');
        }
    }, [isAuthenticated, navigate]);

    // Fetch data
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [tablesData, bookingsData] = await Promise.all([
                    api.get<any[]>('/staff/tables'),
                    api.get<any[]>('/staff/bookings')
                ]);
                setTables(tablesData);
                setBookings(bookingsData);
            } catch (error) {
                console.error('Failed to fetch dashboard data:', error);
            }
        };

        fetchData();
    }, [refreshTrigger]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleGenerateReport = async () => {
        setLoading(true);
        try {
            const response = await api.post<{ suggestion: string }>('/staff/ai/suggest', {});
            setAiSuggestion(response.suggestion);
        } catch (error) {
            console.error('Failed to generate report:', error);
            alert('Failed to generate AI report');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteBooking = async (id: string) => {
        if (!window.confirm('Are you sure you want to cancel this booking?')) return;
        try {
            await api.delete(`/bookings/${id}`);
            setRefreshTrigger(prev => prev + 1);
        } catch (error) {
            console.error('Failed to delete booking:', error);
            alert('Failed to delete booking');
        }
    };

    const handleUpdateBookingStatus = async (id: string, newStatus: string) => {
        try {
            await api.patch(`/bookings/${id}`, { status: newStatus });
            setRefreshTrigger(prev => prev + 1);
        } catch (error) {
            console.error('Failed to update booking:', error);
            alert('Failed to update booking');
        }
    };

    const getSessionDuration = (startTime: string) => {
        if (!startTime) return '';
        const start = new Date(startTime);
        const now = new Date();
        const diff = Math.floor((now.getTime() - start.getTime()) / 60000); // minutes
        const hours = Math.floor(diff / 60);
        const mins = diff % 60;
        return `${hours}h ${mins}m`;
    };

    return (
        <div className="w-full max-w-[1920px] mx-auto space-y-6 p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold">Staff Dashboard</h2>
                    <p className="text-gray-400">Manage restaurant operations efficiently.</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex bg-card p-1 rounded-lg border border-border">
                        <button
                            onClick={() => setActiveTab('tables')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'tables' ? 'bg-primary text-white shadow' : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            <LayoutGrid className="w-4 h-4" /> Tables
                        </button>
                        <button
                            onClick={() => setActiveTab('bookings')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'bookings' ? 'bg-primary text-white shadow' : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            <List className="w-4 h-4" /> Bookings
                        </button>
                        <button
                            onClick={() => setActiveTab('ai')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'ai' ? 'bg-purple-600 text-white shadow' : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            <Sparkles className="w-4 h-4" /> AI Suggestions
                        </button>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                        title="Logout"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 min-h-[400px]">
                {activeTab === 'tables' && (
                    <div className="text-center space-y-4 py-8">
                        <div className="flex justify-between items-center max-w-2xl mx-auto mb-6">
                            <h3 className="text-xl font-semibold flex items-center gap-2">
                                <LayoutGrid className="w-5 h-5" /> Table Status
                            </h3>
                            <button onClick={() => setRefreshTrigger(prev => prev + 1)} className="p-2 hover:bg-gray-800 rounded-full transition-colors">
                                <RefreshCw className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
                            {tables.length > 0 ? tables.map((table) => (
                                <div key={table.id} className={`aspect-square border-2 rounded-xl flex flex-col items-center justify-center relative overflow-hidden transition-all ${table.status === 'occupied' ? 'border-red-500/30 bg-red-500/5' : 'border-green-500/30 bg-green-500/5'}`}>
                                    <span className="font-bold text-2xl mb-1">T-{table.id}</span>
                                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${table.status === 'occupied' ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                                        {table.status}
                                    </span>

                                    {table.status === 'occupied' && table.sessionStartTime && (
                                        <div className="mt-2 flex items-center gap-1 text-xs text-gray-400">
                                            <Clock className="w-3 h-3" />
                                            {getSessionDuration(table.sessionStartTime)}
                                        </div>
                                    )}
                                </div>
                            )) : (
                                <p className="col-span-full text-gray-500">Loading tables...</p>
                            )}
                        </div>
                    </div>
                )}

                {activeTab === 'bookings' && (
                    <div className="text-center space-y-4 py-8">
                        <div className="flex justify-between items-center max-w-2xl mx-auto mb-6">
                            <h3 className="text-xl font-semibold flex items-center gap-2">
                                <List className="w-5 h-5" /> Reservations
                            </h3>
                            <button onClick={() => setRefreshTrigger(prev => prev + 1)} className="p-2 hover:bg-gray-800 rounded-full transition-colors">
                                <RefreshCw className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="space-y-3 max-w-2xl mx-auto">
                            {bookings.length > 0 ? bookings.map((booking) => (
                                <div key={booking.id} className="flex items-center justify-between p-4 bg-background border border-border rounded-xl hover:border-primary/30 transition-colors group">
                                    <div className="text-left">
                                        <div className="font-bold text-lg text-foreground">{booking.customerName}</div>
                                        <div className="text-sm text-gray-400 flex items-center gap-2">
                                            <span>{booking.partySize} guests</span>
                                            <span>•</span>
                                            <span>{booking.time || booking.requestedTime}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className={`px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider ${booking.status === 'confirmed' ? 'bg-green-500/10 text-green-400' :
                                            booking.status === 'cancelled' ? 'bg-red-500/10 text-red-400' :
                                                'bg-yellow-500/10 text-yellow-400'
                                            }`}>
                                            {booking.status}
                                        </div>

                                        <div className="flex items-center gap-2">
                                            {booking.status !== 'cancelled' && (
                                                <>
                                                    {booking.status === 'pending' && (
                                                        <button
                                                            onClick={() => handleUpdateBookingStatus(booking.id, 'confirmed')}
                                                            className="p-2 hover:bg-green-500/20 text-gray-400 hover:text-green-400 rounded-lg transition-colors"
                                                            title="Confirm"
                                                        >
                                                            <Check className="w-4 h-4" />
                                                        </button>
                                                    )}
                                                    <button
                                                        onClick={() => handleDeleteBooking(booking.id)}
                                                        className="p-2 hover:bg-red-500/20 text-gray-400 hover:text-red-400 rounded-lg transition-colors"
                                                        title="Cancel Booking"
                                                    >
                                                        <X className="w-4 h-4" />
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <p className="text-gray-500">No bookings found.</p>
                            )}
                        </div>
                    </div>
                )}

                {activeTab === 'ai' && (
                    <div className="text-center space-y-4 py-12">
                        <Sparkles className="w-16 h-16 text-purple-500/50 mx-auto" />
                        <h3 className="text-xl font-semibold">AI Insights</h3>
                        <p className="text-gray-400">
                            Smart recommendations for seating, staffing, and inventory.
                        </p>

                        {aiSuggestion && (
                            <div className="max-w-xl mx-auto mt-6 p-6 bg-purple-500/10 border border-purple-500/20 rounded-xl text-left">
                                <h4 className="font-bold text-purple-400 mb-2 flex items-center gap-2">
                                    <Sparkles className="w-4 h-4" /> Analysis Result
                                </h4>
                                <p className="text-gray-200 leading-relaxed">
                                    {aiSuggestion}
                                </p>
                            </div>
                        )}

                        <button
                            onClick={handleGenerateReport}
                            disabled={loading}
                            className="mt-8 px-6 py-2 bg-purple-600/20 text-purple-400 border border-purple-600/50 rounded-lg hover:bg-purple-600/30 transition-colors disabled:opacity-50"
                        >
                            {loading ? 'Analyzing...' : 'Generate New Report'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StaffDashboardPage;
