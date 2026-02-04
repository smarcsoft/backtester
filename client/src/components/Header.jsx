import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-gray-800 border-b border-gray-700">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/dashboard" className="flex items-center space-x-2">
          <div className="text-2xl font-bold text-primary-400">Portfolio Backtester</div>
        </Link>
        <div className="flex items-center space-x-6">
          <Link
            to="/dashboard"
            className="text-gray-300 hover:text-white transition-colors"
          >
            Dashboard
          </Link>
          <Link
            to="/portfolio/new"
            className="text-gray-300 hover:text-white transition-colors"
          >
            New Portfolio
          </Link>
          <div className="flex items-center space-x-4">
            <span className="text-gray-400">Welcome, {user?.username}</span>
            <button
              onClick={handleLogout}
              className="btn-secondary text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
