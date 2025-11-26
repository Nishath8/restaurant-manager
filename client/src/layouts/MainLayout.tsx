import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, CalendarDays, UtensilsCrossed, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

import { useAuth } from '../context/AuthContext';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const location = useLocation();
    const { theme, toggleTheme } = useTheme();
    const { isAuthenticated, logout } = useAuth();

    const isActive = (path: string) => {
        return location.pathname === path ? 'text-primary' : 'text-gray-400 hover:text-white';
    };

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col">
            {/* Navigation Bar */}
            <nav className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-50">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center">
                            <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
                                <UtensilsCrossed className="w-6 h-6 text-primary" />
                                <span>AI Lite Manager</span>
                            </Link>
                        </div>
                        <div className="ml-10 flex items-baseline space-x-8">
                            <Link to="/" className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/')}`}>
                                Home
                            </Link>
                            <Link to="/book" className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/book')}`}>
                                <CalendarDays className="w-4 h-4" />
                                Book Table
                            </Link>

                            {isAuthenticated && (
                                <Link to="/dashboard" className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/dashboard')}`}>
                                    <LayoutDashboard className="w-4 h-4" />
                                    Staff Dashboard
                                </Link>
                            )}

                            {isAuthenticated ? (
                                <button
                                    onClick={logout}
                                    className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-gray-400 hover:text-red-400 transition-colors"
                                >
                                    Logout
                                </button>
                            ) : (
                                <Link to="/login" className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/login')}`}>
                                    Login
                                </Link>
                            )}

                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
                                aria-label="Toggle Theme"
                            >
                                {theme === 'dark' ? (
                                    <Sun className="w-5 h-5 text-yellow-500" />
                                ) : (
                                    <Moon className="w-5 h-5 text-gray-700" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-grow w-full">
                {children}
            </main>

            {/* Footer */}
            <footer className="border-t border-border py-6 bg-card/30">
                <div className="w-full px-4 text-center text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} AI Lite Restaurant Manager. Frontend Only.
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;
