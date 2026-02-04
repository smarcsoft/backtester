import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { portfolios } from '../services/api';

export default function Dashboard() {
  const [portfolioList, setPortfolioList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPortfolios();
  }, []);

  const loadPortfolios = async () => {
    try {
      const response = await portfolios.getAll();
      setPortfolioList(response.data);
    } catch (err) {
      setError('Failed to load portfolios');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this portfolio?')) {
      return;
    }

    try {
      await portfolios.delete(id);
      setPortfolioList(portfolioList.filter(p => p.id !== id));
    } catch (err) {
      alert('Failed to delete portfolio');
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Portfolios</h1>
        <Link to="/portfolio/new" className="btn-primary">
          Create New Portfolio
        </Link>
      </div>

      {error && (
        <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {portfolioList.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-400 text-lg mb-4">
            You haven't created any portfolios yet.
          </p>
          <Link to="/portfolio/new" className="btn-primary">
            Create Your First Portfolio
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioList.map((portfolio) => (
            <div key={portfolio.id} className="card hover:border-primary-500 border border-transparent transition-colors">
              <h3 className="text-xl font-semibold mb-2">{portfolio.name}</h3>
              <p className="text-gray-400 text-sm mb-4">
                Created: {new Date(portfolio.created_at).toLocaleDateString()}
              </p>
              <div className="flex space-x-2">
                <Link
                  to={`/portfolio/${portfolio.id}`}
                  className="btn-primary flex-1 text-center"
                >
                  View
                </Link>
                <button
                  onClick={() => handleDelete(portfolio.id)}
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
