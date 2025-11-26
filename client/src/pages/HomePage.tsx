import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Utensils } from 'lucide-react';

import { api } from '../services/api';

const HomePage: React.FC = () => {
    const [isConnected, setIsConnected] = React.useState(false);

    React.useEffect(() => {
        const checkHealth = async () => {
            try {
                await api.get('/health');
                setIsConnected(true);
            } catch (error) {
                setIsConnected(false);
            }
        };
        checkHealth();
    }, []);

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-8 animate-fade-in">
            <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-full blur opacity-25"></div>
                <div className="relative bg-card p-4 rounded-full border border-border">
                    <Utensils className="w-12 h-12 text-primary" />
                </div>
            </div>

            <div className="space-y-4 max-w-2xl">
                <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                    AI Lite Restaurant Manager
                </h1>
                <p className="text-xl text-gray-400">
                    Experience the future of dining management. Seamless bookings, intelligent insights, and effortless control.
                </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md justify-center">
                <Link
                    to="/book"
                    className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-primary hover:bg-primary/90 rounded-lg transition-all shadow-lg hover:shadow-primary/25"
                >
                    Book a Table
                    <ChevronRight className="ml-2 w-4 h-4" />
                </Link>
                <Link
                    to="/dashboard"
                    className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-gray-300 bg-card hover:bg-card/80 border border-border rounded-lg transition-all"
                >
                    Staff Dashboard
                </Link>
            </div>

            <div className={`mt-12 p-4 rounded-lg border text-sm max-w-md transition-colors ${isConnected
                    ? 'bg-green-500/10 border-green-500/20 text-green-400'
                    : 'bg-yellow-500/10 border-yellow-500/20 text-yellow-500'
                }`}>
                <p className="font-semibold flex items-center justify-center gap-2">
                    Backend Status: {isConnected ? 'Connected' : 'Not Connected'}
                    <span className={`relative flex h-2 w-2`}>
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isConnected ? 'bg-green-400' : 'bg-yellow-400'}`}></span>
                        <span className={`relative inline-flex rounded-full h-2 w-2 ${isConnected ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
                    </span>
                </p>
                <p className="opacity-80 mt-1">
                    {isConnected
                        ? 'System is online and ready.'
                        : 'Ensure backend server is running on port 3000.'}
                </p>
            </div>
        </div>
    );
};

export default HomePage;
