import React, { useState } from 'react';
import { Search, FileQuestion } from 'lucide-react';
import { useParams } from 'react-router-dom';

const BookingStatusPage: React.FC = () => {
    const { id } = useParams();
    const [searchId, setSearchId] = useState(id || '');

    return (
        <div className="w-full max-w-[1920px] mx-auto space-y-8 p-4 sm:p-6 lg:p-8">
            <div className="text-center">
                <h2 className="text-3xl font-bold">Booking Status</h2>
                <p className="text-gray-400 mt-2">Check the status of your reservation.</p>
            </div>

            <div className="flex gap-2">
                <div className="relative flex-grow">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Enter Booking ID"
                        className="w-full bg-card border border-border rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                        value={searchId}
                        onChange={(e) => setSearchId(e.target.value)}
                    />
                </div>
                <button className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                    Search
                </button>
            </div>

            <div className="bg-card border border-border rounded-xl p-8 text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center">
                    <FileQuestion className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold">Status Placeholder</h3>
                <p className="text-gray-400">
                    Booking status details will appear here once the backend is connected.
                </p>
                {searchId && (
                    <div className="mt-4 p-3 bg-gray-800/50 rounded text-sm font-mono text-primary">
                        Searching for ID: {searchId}
                    </div>
                )}
            </div>
        </div>
    );
};

export default BookingStatusPage;
