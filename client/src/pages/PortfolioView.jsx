import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { portfolios } from '../services/api';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444', '#6366f1', '#14b8a6'];

export default function PortfolioView() {
  const { id } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [backtestResults, setBacktestResults] = useState(null);
  const [timeHorizon, setTimeHorizon] = useState(12);
  const [loading, setLoading] = useState(true);
  const [backtesting, setBacktesting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPortfolio();
  }, [id]);

  useEffect(() => {
    if (portfolio) {
      runBacktest();
    }
  }, [portfolio, timeHorizon]);

  const loadPortfolio = async () => {
    try {
      const response = await portfolios.getOne(id);
      setPortfolio(response.data);
    } catch (err) {
      setError('Failed to load portfolio');
    } finally {
      setLoading(false);
    }
  };

  const runBacktest = async () => {
    setBacktesting(true);
    setError('');
    try {
      const response = await portfolios.backtest(id, timeHorizon);
      setBacktestResults(response.data);
    } catch (err) {
      setError('Failed to run backtest');
    } finally {
      setBacktesting(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!portfolio) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="card text-center">
          <p className="text-xl mb-4">Portfolio not found</p>
          <Link to="/dashboard" className="btn-primary">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const pieData = portfolio.holdings.map(h => ({
    name: h.symbol,
    value: h.weight
  }));

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">{portfolio.name}</h1>
        <Link to="/dashboard" className="btn-secondary">
          Back to Dashboard
        </Link>
      </div>

      {error && (
        <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <h3 className="text-sm font-medium text-gray-400 mb-1">Holdings</h3>
          <p className="text-3xl font-bold">{portfolio.holdings.length}</p>
        </div>
        {backtestResults && (
          <>
            <div className="card">
              <h3 className="text-sm font-medium text-gray-400 mb-1">Total Return</h3>
              <p
                className={`text-3xl font-bold ${
                  backtestResults.metrics.totalReturn >= 0
                    ? 'text-green-400'
                    : 'text-red-400'
                }`}
              >
                {backtestResults.metrics.totalReturn >= 0 ? '+' : ''}
                {backtestResults.metrics.totalReturn}%
              </p>
            </div>
            <div className="card">
              <h3 className="text-sm font-medium text-gray-400 mb-1">Sharpe Ratio</h3>
              <p className="text-3xl font-bold">
                {backtestResults.metrics.sharpeRatio}
              </p>
            </div>
          </>
        )}
      </div>

      <div className="card mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Backtest Results</h2>
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium">Time Horizon (months):</label>
            <select
              value={timeHorizon}
              onChange={(e) => setTimeHorizon(parseInt(e.target.value))}
              className="input-field w-40"
              disabled={backtesting}
            >
              <option value={1}>1 month</option>
              <option value={3}>3 months</option>
              <option value={6}>6 months</option>
              <option value={12}>1 year</option>
              <option value={18}>18 months</option>
              <option value={24}>2 years</option>
              <option value={36}>3 years</option>
              <option value={48}>4 years</option>
              <option value={60}>5 years</option>
              <option value={84}>7 years</option>
              <option value={120}>10 years</option>
            </select>
          </div>
        </div>

        {backtesting ? (
          <div className="text-center py-12 text-gray-400">Running backtest...</div>
        ) : backtestResults ? (
          <>
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4">Portfolio Value Over Time</h3>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={backtestResults.portfolioValues}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis
                    dataKey="date"
                    stroke="#9ca3af"
                    tick={{ fill: '#9ca3af' }}
                  />
                  <YAxis stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1f2937',
                      border: '1px solid #374151',
                      borderRadius: '0.5rem'
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#0ea5e9"
                    strokeWidth={2}
                    dot={false}
                    name="Portfolio Value"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Performance Metrics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between p-3 bg-gray-700/50 rounded">
                    <span className="text-gray-400">Initial Value</span>
                    <span className="font-semibold">
                      ${backtestResults.metrics.initialValue}
                    </span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-700/50 rounded">
                    <span className="text-gray-400">Final Value</span>
                    <span className="font-semibold">
                      ${backtestResults.metrics.finalValue}
                    </span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-700/50 rounded">
                    <span className="text-gray-400">Total Return</span>
                    <span
                      className={`font-semibold ${
                        backtestResults.metrics.totalReturn >= 0
                          ? 'text-green-400'
                          : 'text-red-400'
                      }`}
                    >
                      {backtestResults.metrics.totalReturn >= 0 ? '+' : ''}
                      {backtestResults.metrics.totalReturn}%
                    </span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-700/50 rounded">
                    <span className="text-gray-400">Volatility (Annual)</span>
                    <span className="font-semibold">
                      {backtestResults.metrics.volatility}%
                    </span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-700/50 rounded">
                    <span className="text-gray-400">Max Drawdown</span>
                    <span className="font-semibold text-red-400">
                      -{backtestResults.metrics.maxDrawdown}%
                    </span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-700/50 rounded">
                    <span className="text-gray-400">Sharpe Ratio</span>
                    <span className="font-semibold">
                      {backtestResults.metrics.sharpeRatio}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Portfolio Allocation</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name} ${value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1f2937',
                        border: '1px solid #374151',
                        borderRadius: '0.5rem'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        ) : null}
      </div>

      <div className="card">
        <h2 className="text-2xl font-semibold mb-6">Holdings</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4">Symbol</th>
                <th className="text-left py-3 px-4">Industry</th>
                <th className="text-left py-3 px-4">Classification Path</th>
                <th className="text-right py-3 px-4">Weight</th>
              </tr>
            </thead>
            <tbody>
              {portfolio.holdings.map((holding) => {
                const path = [holding.supersector, holding.sector, holding.subsector]
                  .filter(Boolean)
                  .join(' > ');
                return (
                  <tr
                    key={holding.id}
                    className="border-b border-gray-700/50 hover:bg-gray-700/30"
                  >
                    <td className="py-3 px-4 font-medium">{holding.symbol}</td>
                    <td className="py-3 px-4 text-gray-400">{holding.industry}</td>
                    <td className="py-3 px-4 text-gray-400 text-sm">{path}</td>
                    <td className="py-3 px-4 text-right font-semibold">
                      {holding.weight}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
