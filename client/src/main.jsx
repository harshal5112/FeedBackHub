import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import FeedbackForm from './pages/FeedbackForm';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import './index.css';

function Protected({ children }) {
  return useAuth().token ? children : <Navigate to="/login" replace />;
}

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FeedbackForm />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Protected><Dashboard /></Protected>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>,
);
