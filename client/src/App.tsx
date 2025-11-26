import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import BookTablePage from './pages/BookTablePage';
import BookingStatusPage from './pages/BookingStatusPage';
import StaffDashboardPage from './pages/StaffDashboardPage';
import LoginPage from './pages/LoginPage';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/book" element={<BookTablePage />} />
          <Route path="/booking/:id" element={<BookingStatusPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<StaffDashboardPage />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
