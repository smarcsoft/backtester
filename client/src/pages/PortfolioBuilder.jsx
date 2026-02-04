import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { themes as themesApi, portfolios } from '../services/api';
import ThemeTree from '../components/ThemeTree';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';

export default function PortfolioBuilder() {
  const [portfolioName, setPortfolioName] = useState('');
  const [themesData, setThemesData] = useState({});
  const [selectedThemes, setSelectedThemes] = useState([]);
  const [selectedSecurities, setSelectedSecurities] = useState([]);
  const [availableSecurities, setAvailableSecurities] = useState([]);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingSecurities, setLoadingSecurities] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [backtestResults, setBacktestResults] = useState(null);
  const [backtesting, setBacktesting] = useState(false);
  const [timeHorizon, setTimeHorizon] = useState(365); // Default: 1 year in days
  const [tempTimeHorizon, setTempTimeHorizon] = useState(365); // Temporary value while dragging slider
  const [selectedDataPoint, setSelectedDataPoint] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadThemes();
  }, []);

  useEffect(() => {
    if (selectedThemes.length > 0 && step === 2) {
      loadSecurities();
    }
  }, [selectedThemes, step]);

  useEffect(() => {
    if (step === 4 && selectedSecurities.length > 0) {
      runBacktest();
    }
  }, [timeHorizon, step]);

  useEffect(() => {
    setTempTimeHorizon(timeHorizon);
  }, [timeHorizon]);

  const loadThemes = async () => {
    try {
      const response = await themesApi.getAll();
      setThemesData(response.data);
    } catch (err) {
      setError('Failed to load themes');
    } finally {
      setLoading(false);
    }
  };

  const loadSecurities = async () => {
    setLoadingSecurities(true);
    const securitiesMap = new Map();

    try {
      // Load securities for each selected node
      for (const themeKey of selectedThemes) {
        const parts = themeKey.split('|');
        const [industry, supersector, sector, subsector] = parts;

        const response = await themesApi.getSecurities({
          industry,
          supersector,
          sector,
          subsector
        });

        response.data.forEach(company => {
          const key = company.symbol;
          if (!securitiesMap.has(key)) {
            securitiesMap.set(key, {
              ...company,
              industry,
              supersector: supersector || '',
              sector: sector || '',
              subsector: subsector || '',
              themePath: parts.filter(Boolean).join(' > ')
            });
          }
        });
      }

      setAvailableSecurities(Array.from(securitiesMap.values()));
    } catch (err) {
      setError('Failed to load securities');
    } finally {
      setLoadingSecurities(false);
    }
  };

  const handleThemeSelectionChange = (newSelection) => {
    setSelectedThemes(newSelection);
  };

  const toggleSecurity = (security) => {
    setSelectedSecurities(prev => {
      const exists = prev.find(s => s.symbol === security.symbol);
      if (exists) {
        // Remove security and auto-balance remaining
        const filtered = prev.filter(s => s.symbol !== security.symbol);
        if (filtered.length === 0) return filtered;

        const equalWeight = parseFloat((100 / filtered.length).toFixed(2));
        return filtered.map((s, i) => ({
          ...s,
          weight: i === filtered.length - 1
            ? parseFloat((100 - equalWeight * (filtered.length - 1)).toFixed(2))
            : equalWeight
        }));
      } else {
        // Add security and auto-balance all
        const newSecurities = [...prev, {
          symbol: security.symbol,
          name: security.name,
          industry: security.industry,
          supersector: security.supersector,
          sector: security.sector,
          subsector: security.subsector,
          weight: 0
        }];

        const equalWeight = parseFloat((100 / newSecurities.length).toFixed(2));
        return newSecurities.map((s, i) => ({
          ...s,
          weight: i === newSecurities.length - 1
            ? parseFloat((100 - equalWeight * (newSecurities.length - 1)).toFixed(2))
            : equalWeight
        }));
      }
    });
  };

  const updateWeight = (symbol, weight) => {
    setSelectedSecurities(prev => {
      const newWeight = parseFloat(weight) || 0;

      // Clamp weight to 0-100 range
      const clampedWeight = Math.max(0, Math.min(100, newWeight));

      // Calculate total weight of other securities
      const otherSecurities = prev.filter(s => s.symbol !== symbol);
      const otherTotalWeight = otherSecurities.reduce((sum, s) => sum + s.weight, 0);

      // Calculate remaining weight to distribute
      const remainingWeight = 100 - clampedWeight;

      // If no other securities or their total weight is 0, distribute equally
      if (otherSecurities.length === 0) {
        return prev.map(s =>
          s.symbol === symbol ? { ...s, weight: 100 } : s
        );
      }

      // Distribute remaining weight proportionally
      return prev.map(s => {
        if (s.symbol === symbol) {
          return { ...s, weight: clampedWeight };
        } else {
          // If other securities had no weight, distribute equally
          if (otherTotalWeight === 0) {
            return { ...s, weight: parseFloat((remainingWeight / otherSecurities.length).toFixed(2)) };
          }
          // Otherwise, distribute proportionally to current weights
          const proportion = s.weight / otherTotalWeight;
          return { ...s, weight: parseFloat((remainingWeight * proportion).toFixed(2)) };
        }
      });
    });
  };

  const autoBalanceWeights = () => {
    const count = selectedSecurities.length;
    if (count === 0) return;

    const equalWeight = parseFloat((100 / count).toFixed(2));
    setSelectedSecurities(prev =>
      prev.map((s, i) => ({
        ...s,
        weight: i === count - 1 ? parseFloat((100 - equalWeight * (count - 1)).toFixed(2)) : equalWeight
      }))
    );
  };

  const getTotalWeight = () => {
    return selectedSecurities.reduce((sum, s) => sum + s.weight, 0);
  };

  const getTimeHorizonLabel = (days) => {
    const years = Math.floor(days / 365);
    const remainingDays = days % 365;

    if (days < 365) {
      return `${days} day${days !== 1 ? 's' : ''}`;
    } else if (years === 1 && remainingDays === 0) {
      return '1 year';
    } else if (remainingDays === 0) {
      return `${years} years`;
    } else if (years === 1) {
      return `1 year, ${remainingDays} day${remainingDays !== 1 ? 's' : ''}`;
    } else {
      return `${years} years, ${remainingDays} day${remainingDays !== 1 ? 's' : ''}`;
    }
  };

  const getDateRange = (days) => {
    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - days);

    const formatDate = (date) => {
      const day = String(date.getDate()).padStart(2, '0');
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const month = months[date.getMonth()];
      const year = date.getFullYear();
      return `${day} ${month} ${year}`;
    };

    return `${formatDate(startDate)} to ${formatDate(today)}`;
  };

  const runBacktest = async () => {
    setBacktesting(true);
    setError('');

    try {
      // Create a temporary portfolio to backtest
      const response = await portfolios.create({
        name: '_temp_backtest',
        holdings: selectedSecurities
      });

      const portfolioId = response.data.portfolioId;

      // Run backtest - API expects months, convert days to months
      const timeHorizonInMonths = Math.round(timeHorizon / 30);
      const backtestResponse = await portfolios.backtest(portfolioId, timeHorizonInMonths);
      setBacktestResults(backtestResponse.data);

      // Delete temporary portfolio
      await portfolios.delete(portfolioId);
    } catch (err) {
      console.error('Backtest error:', err);
      const errorMessage = err.response?.data?.message || err.message || 'Failed to run backtest';
      setError(`Failed to run backtest: ${errorMessage}`);
    } finally {
      setBacktesting(false);
    }
  };

  const handleSave = async () => {
    if (!portfolioName.trim()) {
      setError('Please enter a portfolio name');
      return;
    }

    if (selectedSecurities.length === 0) {
      setError('Please select at least one security');
      return;
    }

    const totalWeight = getTotalWeight();
    if (Math.abs(totalWeight - 100) > 0.01) {
      setError(`Weights must sum to 100% (current: ${totalWeight.toFixed(2)}%)`);
      return;
    }

    setSaving(true);
    setError('');

    try {
      const response = await portfolios.create({
        name: portfolioName,
        holdings: selectedSecurities
      });
      navigate(`/portfolio/${response.data.portfolioId}`);
    } catch (err) {
      setError('Failed to save portfolio');
      setSaving(false);
    }
  };

  const getSelectedThemesCount = () => {
    const industries = new Set();
    const supersectors = new Set();
    const sectors = new Set();
    const subsectors = new Set();

    selectedThemes.forEach(theme => {
      const parts = theme.split('|');
      if (parts.length >= 1) industries.add(parts[0]);
      if (parts.length >= 2) supersectors.add(`${parts[0]}|${parts[1]}`);
      if (parts.length >= 3) sectors.add(`${parts[0]}|${parts[1]}|${parts[2]}`);
      if (parts.length >= 4) subsectors.add(theme);
    });

    return {
      industries: industries.size,
      supersectors: supersectors.size,
      sectors: sectors.size,
      subsectors: subsectors.size
    };
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  const themeCounts = getSelectedThemesCount();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Create New Portfolio</h1>

      {error && (
        <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      <div className="mb-8">
        <div className="flex space-x-2 mb-6">
          {[1, 2, 3, 4, 5].map(s => (
            <div
              key={s}
              className={`flex-1 h-2 rounded ${
                s <= step ? 'bg-primary-500' : 'bg-gray-700'
              }`}
            />
          ))}
        </div>
      </div>

      {step === 1 && (
        <div className="card">
          <h2 className="text-2xl font-semibold mb-4">Step 1: Select Themes</h2>
          <p className="text-gray-400 mb-4 text-sm">
            Choose from the ICB classification hierarchy. Click on any label to expand and select nodes.
          </p>

          {/* Always visible selection summary */}
          <div className="mb-4 p-3 bg-gray-700/50 rounded-lg">
            <h3 className="font-semibold mb-2 text-sm">Selection Summary</h3>
            <div className="grid grid-cols-4 gap-3 text-sm">
              <div>
                <div className="text-gray-400 text-xs">Industries</div>
                <div className="text-lg font-bold text-primary-400">{themeCounts.industries}</div>
              </div>
              <div>
                <div className="text-gray-400 text-xs">Supersectors</div>
                <div className="text-lg font-bold text-primary-400">{themeCounts.supersectors}</div>
              </div>
              <div>
                <div className="text-gray-400 text-xs">Sectors</div>
                <div className="text-lg font-bold text-primary-400">{themeCounts.sectors}</div>
              </div>
              <div>
                <div className="text-gray-400 text-xs">Subsectors</div>
                <div className="text-lg font-bold text-primary-400">{themeCounts.subsectors}</div>
              </div>
            </div>
          </div>

          {/* Multi-column layout for tree view */}
          <div className="grid grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto">
            {/* Split industries into two columns */}
            <div>
              {Object.entries(themesData).slice(0, Math.ceil(Object.keys(themesData).length / 2)).map(([industryName, industryData]) => (
                <ThemeTree
                  key={industryName}
                  themes={{[industryName]: industryData}}
                  selectedNodes={selectedThemes}
                  onSelectionChange={handleThemeSelectionChange}
                />
              ))}
            </div>
            <div>
              {Object.entries(themesData).slice(Math.ceil(Object.keys(themesData).length / 2)).map(([industryName, industryData]) => (
                <ThemeTree
                  key={industryName}
                  themes={{[industryName]: industryData}}
                  selectedNodes={selectedThemes}
                  onSelectionChange={handleThemeSelectionChange}
                />
              ))}
            </div>
          </div>

          <div className="flex justify-end mt-4">
            <button
              onClick={() => setStep(2)}
              disabled={selectedThemes.length === 0}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next: Select Securities ({selectedThemes.length} themes selected)
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="card">
          <h2 className="text-2xl font-semibold mb-6">Step 2: Select Securities</h2>
          <p className="text-gray-400 mb-6">
            Choose individual stocks from your selected themes ({availableSecurities.length} available)
          </p>

          {loadingSecurities ? (
            <div className="text-center py-12 text-gray-400">Loading securities...</div>
          ) : (
            <>
              <div className="mb-4 flex justify-between items-center">
                <div className="text-sm text-gray-400">
                  {selectedSecurities.length} securities selected
                </div>
                {selectedSecurities.length > 0 && (
                  <button
                    onClick={() => setSelectedSecurities([])}
                    className="text-sm text-red-400 hover:text-red-300"
                  >
                    Clear All
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[600px] overflow-y-auto">
                {availableSecurities.map(security => {
                  const isSelected = selectedSecurities.some(s => s.symbol === security.symbol);
                  return (
                    <button
                      key={security.symbol}
                      onClick={() => toggleSecurity(security)}
                      className={`text-left p-4 rounded-lg border-2 transition-all ${
                        isSelected
                          ? 'border-primary-500 bg-primary-900/30'
                          : 'border-gray-700 hover:border-gray-600'
                      }`}
                    >
                      <div className="font-medium">{security.symbol}</div>
                      <div className="text-sm text-gray-400 mt-1">{security.name}</div>
                      <div className="text-xs text-gray-500 mt-2">{security.themePath}</div>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          <div className="flex justify-between mt-6">
            <button onClick={() => setStep(1)} className="btn-secondary">
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={selectedSecurities.length === 0}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next: Adjust Weights
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="card">
          <h2 className="text-2xl font-semibold mb-6">Step 3: Adjust Weights</h2>
          <p className="text-gray-400 mb-6">
            Set portfolio weights (must total 100%)
          </p>

          <div className="flex justify-between items-center mb-4">
            <div className="text-lg">
              Total Weight:{' '}
              <span
                className={`font-bold ${
                  Math.abs(getTotalWeight() - 100) < 0.01
                    ? 'text-green-400'
                    : 'text-red-400'
                }`}
              >
                {getTotalWeight().toFixed(2)}%
              </span>
            </div>
            <button onClick={autoBalanceWeights} className="btn-secondary">
              Auto Balance
            </button>
          </div>

          {/* Two-column layout: Chart on left, Controls on right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Portfolio Composition Chart */}
            <div className="border border-gray-700 rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-4 text-center">Portfolio Composition</h3>
              {selectedSecurities.length > 0 && getTotalWeight() > 0 ? (
                <ResponsiveContainer width="100%" height={400}>
                  <PieChart>
                    <Pie
                      data={selectedSecurities.filter(s => s.weight > 0)}
                      dataKey="weight"
                      nameKey="symbol"
                      cx="50%"
                      cy="50%"
                      outerRadius={140}
                      label={({ symbol }) => symbol}
                      labelLine={true}
                    >
                      {selectedSecurities.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={`hsl(${(index * 360) / selectedSecurities.length}, 70%, 60%)`}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1f2937',
                        border: '1px solid #374151',
                        borderRadius: '0.5rem'
                      }}
                      formatter={(value, name) => [`${value.toFixed(2)}%`, name]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[400px] flex items-center justify-center text-gray-500">
                  Set weights to see portfolio composition
                </div>
              )}
            </div>

            {/* Weight Adjustment Controls */}
            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {selectedSecurities.map(security => (
                <div
                  key={security.symbol}
                  className="p-4 border border-gray-700 rounded-lg"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <div className="font-medium">{security.symbol}</div>
                      <div className="text-sm text-gray-400">{security.name}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {[security.industry, security.supersector, security.sector, security.subsector]
                          .filter(Boolean)
                          .join(' > ')}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 ml-4">
                      <input
                        type="number"
                        value={security.weight}
                        onChange={(e) => updateWeight(security.symbol, e.target.value)}
                        min="0"
                        max="100"
                        step="0.01"
                        className="input-field w-20 text-right"
                      />
                      <span className="text-sm">%</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="range"
                      value={security.weight}
                      onChange={(e) => updateWeight(security.symbol, e.target.value)}
                      min="0"
                      max="100"
                      step="0.1"
                      className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                      style={{
                        background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${security.weight}%, #374151 ${security.weight}%, #374151 100%)`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between">
            <button onClick={() => setStep(2)} className="btn-secondary">
              Back
            </button>
            <button
              onClick={() => setStep(4)}
              disabled={Math.abs(getTotalWeight() - 100) > 0.03}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next: Backtest
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-6">
          {/* Section 1: Time Period Selection */}
          <div className="card">
            <h2 className="text-2xl font-semibold mb-4">Step 4: Backtest Portfolio</h2>
            <p className="text-gray-400 mb-6">
              Select a time period to see how your portfolio would have performed
            </p>

            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <label className="text-sm font-medium">Time Horizon</label>
                <div className="text-right">
                  <div className="text-lg font-bold text-primary-400">
                    {getTimeHorizonLabel(tempTimeHorizon)}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    {getDateRange(tempTimeHorizon)}
                  </div>
                </div>
              </div>

              <input
                type="range"
                min="1"
                max="3650"
                step="1"
                value={tempTimeHorizon}
                onChange={(e) => setTempTimeHorizon(parseInt(e.target.value))}
                onMouseUp={(e) => setTimeHorizon(parseInt(e.target.value))}
                disabled={backtesting}
                className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(tempTimeHorizon / 3650) * 100}%, #374151 ${(tempTimeHorizon / 3650) * 100}%, #374151 100%)`
                }}
              />

              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>1 day</span>
                <span>3 years</span>
                <span>5 years</span>
                <span>10 years</span>
              </div>
            </div>

            {backtesting && (
              <div className="mt-4 text-center text-primary-400 animate-pulse">
                Running backtest...
              </div>
            )}
          </div>

          {/* Section 2: Backtest Results Graph */}
          {!backtesting && (
            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Portfolio Value Over Time</h3>
              {backtestResults ? (
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart
                    data={backtestResults.portfolioValues}
                    onClick={(data) => {
                      if (data && data.activePayload) {
                        setSelectedDataPoint(data.activePayload[0].payload);
                      }
                    }}
                  >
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
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-gray-800 border border-gray-600 rounded-lg p-3">
                              <p className="text-sm text-gray-300 mb-2">
                                {payload[0].payload.date}
                              </p>
                              <p className="text-lg font-bold text-primary-400">
                                ${payload[0].value.toFixed(2)}
                              </p>
                              <p className="text-xs text-gray-400 mt-1">
                                Click to view details
                              </p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#0ea5e9"
                      strokeWidth={2}
                      dot={false}
                      name="Portfolio Value"
                      activeDot={{ r: 8, onClick: (_, payload) => setSelectedDataPoint(payload.payload) }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[400px] border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <p className="text-lg mb-2">No backtest results yet</p>
                    <p className="text-sm">Adjust the time horizon above to run backtest</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Section 3: Selected Point */}
          {!backtesting && backtestResults && (
            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold">Selected Point</h3>
                {selectedDataPoint && (
                  <button
                    onClick={() => setSelectedDataPoint(null)}
                    className="text-sm text-gray-400 hover:text-gray-200"
                  >
                    Clear Selection
                  </button>
                )}
              </div>
              {(() => {
                const displayPoint = selectedDataPoint || backtestResults.portfolioValues[backtestResults.portfolioValues.length - 1];
                return (
                  <div className="p-4 bg-gray-700/30 rounded-lg">
                    <div className="mb-4">
                      <p className="text-sm text-gray-400">Date</p>
                      <p className="text-xl font-bold text-primary-400">{displayPoint.date}</p>
                    </div>
                    <div className="mb-4">
                      <p className="text-sm text-gray-400">Portfolio Value</p>
                      <p className="text-2xl font-bold">${displayPoint.value.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-2">Holdings</p>
                      <div className="space-y-2">
                        {selectedSecurities.map(security => {
                          const priceData = backtestResults.priceDataBySymbol?.[security.symbol]?.find(
                            d => d.date === displayPoint.date
                          );
                          return (
                            <div key={security.symbol} className="p-2 bg-gray-700/50 rounded">
                              <div className="flex justify-between mb-1">
                                <span className="text-gray-300 font-medium">{security.symbol}</span>
                                <span className="font-semibold">{security.weight.toFixed(2)}%</span>
                              </div>
                              {priceData && (
                                <div className="text-xs text-gray-400">
                                  Price: ${priceData.price.toFixed(2)}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Section 4: Portfolio Analytics */}
          {!backtesting && backtestResults && (
            <div className="card">
              <h3 className="text-xl font-semibold mb-6">Portfolio Analytics</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold mb-4">Performance Metrics</h4>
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
                  <h4 className="text-lg font-semibold mb-4">Portfolio Allocation</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={selectedSecurities}
                        dataKey="weight"
                        nameKey="symbol"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label={({ symbol }) => symbol}
                      >
                        {selectedSecurities.map((_, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={`hsl(${(index * 360) / selectedSecurities.length}, 70%, 60%)`}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#1f2937',
                          border: '1px solid #374151',
                          borderRadius: '0.5rem'
                        }}
                        formatter={(value) => `${value.toFixed(2)}%`}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          <div className="card">
            <div className="flex justify-between">
              <button onClick={() => setStep(3)} className="btn-secondary">
                Back
              </button>
              <button
                onClick={() => setStep(5)}
                disabled={!backtestResults}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next: Save Portfolio
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 5 && (
        <div className="card">
          <h2 className="text-2xl font-semibold mb-6">Step 5: Save Portfolio</h2>
          <p className="text-gray-400 mb-6">
            Give your portfolio a name and save it
          </p>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Portfolio Name</label>
            <input
              type="text"
              value={portfolioName}
              onChange={(e) => setPortfolioName(e.target.value)}
              placeholder="My Tech Portfolio"
              className="input-field max-w-md"
            />
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4">Portfolio Summary</h3>
            <div className="bg-gray-700/30 rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="text-sm text-gray-400">Total Holdings</div>
                  <div className="text-2xl font-bold text-primary-400">{selectedSecurities.length}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-400">Total Weight</div>
                  <div className={`text-2xl font-bold ${
                    Math.abs(getTotalWeight() - 100) < 0.01
                      ? 'text-green-400'
                      : 'text-red-400'
                  }`}>
                    {getTotalWeight().toFixed(2)}%
                  </div>
                </div>
              </div>
              <div className="border-t border-gray-600 pt-4">
                <div className="text-sm font-medium mb-2">Holdings:</div>
                <div className="space-y-1 max-h-48 overflow-y-auto">
                  {selectedSecurities.map(security => (
                    <div key={security.symbol} className="flex justify-between text-sm">
                      <span className="text-gray-300">{security.symbol} - {security.name}</span>
                      <span className="font-semibold">{security.weight.toFixed(2)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {backtestResults && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4">Backtest Summary</h3>
              <div className="bg-gray-700/30 rounded-lg p-4">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-sm text-gray-400">Total Return</div>
                    <div className={`text-xl font-bold ${
                      backtestResults.metrics.totalReturn >= 0
                        ? 'text-green-400'
                        : 'text-red-400'
                    }`}>
                      {backtestResults.metrics.totalReturn >= 0 ? '+' : ''}
                      {backtestResults.metrics.totalReturn}%
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Sharpe Ratio</div>
                    <div className="text-xl font-bold text-primary-400">
                      {backtestResults.metrics.sharpeRatio}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Max Drawdown</div>
                    <div className="text-xl font-bold text-red-400">
                      -{backtestResults.metrics.maxDrawdown}%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between">
            <button onClick={() => setStep(4)} className="btn-secondary">
              Back
            </button>
            <button
              onClick={handleSave}
              disabled={saving || !portfolioName.trim()}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? 'Saving...' : 'Save Portfolio'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
