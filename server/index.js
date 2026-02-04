require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const db = require('./database');
const { generateToken, authMiddleware } = require('./auth');
const { icbStructure, generateMockPriceData, getCompaniesFromNode, getICBStats } = require('./icbData');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Register
app.post('/api/auth/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    db.run(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [username, hashedPassword],
      function(err) {
        if (err) {
          if (err.message.includes('UNIQUE')) {
            return res.status(400).json({ error: 'Username already exists' });
          }
          return res.status(500).json({ error: 'Registration failed' });
        }

        const token = generateToken(this.lastID, username);
        res.json({ token, username, userId: this.lastID });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }

  db.get('SELECT * FROM users WHERE username = ?', [username], async (err, user) => {
    if (err || !user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken(user.id, user.username);
    res.json({ token, username: user.username, userId: user.id });
  });
});

// Get ICB structure
app.get('/api/themes', authMiddleware, (req, res) => {
  res.json(icbStructure);
});

// Get ICB statistics
app.get('/api/themes/stats', authMiddleware, (req, res) => {
  res.json(getICBStats());
});

// Get securities for any level of the hierarchy
app.get('/api/securities', authMiddleware, (req, res) => {
  const { industry, supersector, sector, subsector } = req.query;

  try {
    let companies = [];

    if (!industry) {
      return res.status(400).json({ error: 'Industry is required' });
    }

    const industryData = icbStructure[industry];
    if (!industryData) {
      return res.status(404).json({ error: 'Industry not found' });
    }

    // If only industry is specified, get all companies from industry
    if (!supersector) {
      companies = getCompaniesFromNode(industryData, 'industry');
      return res.json(companies);
    }

    const supersectorData = industryData.supersectors[supersector];
    if (!supersectorData) {
      return res.status(404).json({ error: 'Supersector not found' });
    }

    // If supersector is specified but not sector, get all companies from supersector
    if (!sector) {
      companies = getCompaniesFromNode(supersectorData, 'supersector');
      return res.json(companies);
    }

    const sectorData = supersectorData.sectors[sector];
    if (!sectorData) {
      return res.status(404).json({ error: 'Sector not found' });
    }

    // If sector is specified but not subsector, get all companies from sector
    if (!subsector) {
      companies = getCompaniesFromNode(sectorData, 'sector');
      return res.json(companies);
    }

    const subsectorData = sectorData.subsectors[subsector];
    if (!subsectorData) {
      return res.status(404).json({ error: 'Subsector not found' });
    }

    // Get companies from specific subsector
    companies = subsectorData.companies || [];
    res.json(companies);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch securities' });
  }
});

// Create portfolio
app.post('/api/portfolios', authMiddleware, (req, res) => {
  const { name, holdings } = req.body;
  const userId = req.user.userId;

  db.run(
    'INSERT INTO portfolios (user_id, name) VALUES (?, ?)',
    [userId, name],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to create portfolio' });
      }

      const portfolioId = this.lastID;

      if (holdings && holdings.length > 0) {
        const stmt = db.prepare(
          'INSERT INTO holdings (portfolio_id, symbol, weight, industry, supersector, sector, subsector) VALUES (?, ?, ?, ?, ?, ?, ?)'
        );

        holdings.forEach(holding => {
          stmt.run([
            portfolioId,
            holding.symbol,
            holding.weight,
            holding.industry,
            holding.supersector || null,
            holding.sector || null,
            holding.subsector || null
          ]);
        });

        stmt.finalize((err) => {
          if (err) {
            return res.status(500).json({ error: 'Failed to save holdings' });
          }
          res.json({ portfolioId, name });
        });
      } else {
        res.json({ portfolioId, name });
      }
    }
  );
});

// Get user's portfolios
app.get('/api/portfolios', authMiddleware, (req, res) => {
  const userId = req.user.userId;

  db.all(
    'SELECT * FROM portfolios WHERE user_id = ? ORDER BY updated_at DESC',
    [userId],
    (err, portfolios) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch portfolios' });
      }
      res.json(portfolios);
    }
  );
});

// Get portfolio details
app.get('/api/portfolios/:id', authMiddleware, (req, res) => {
  const portfolioId = req.params.id;
  const userId = req.user.userId;

  db.get(
    'SELECT * FROM portfolios WHERE id = ? AND user_id = ?',
    [portfolioId, userId],
    (err, portfolio) => {
      if (err || !portfolio) {
        return res.status(404).json({ error: 'Portfolio not found' });
      }

      db.all(
        'SELECT * FROM holdings WHERE portfolio_id = ?',
        [portfolioId],
        (err, holdings) => {
          if (err) {
            return res.status(500).json({ error: 'Failed to fetch holdings' });
          }

          db.get(
            'SELECT * FROM backtest_configs WHERE portfolio_id = ?',
            [portfolioId],
            (err, config) => {
              res.json({
                ...portfolio,
                holdings,
                backtestConfig: config || { time_horizon_months: 12 }
              });
            }
          );
        }
      );
    }
  );
});

// Update portfolio holdings
app.put('/api/portfolios/:id/holdings', authMiddleware, (req, res) => {
  const portfolioId = req.params.id;
  const userId = req.user.userId;
  const { holdings } = req.body;

  db.get(
    'SELECT * FROM portfolios WHERE id = ? AND user_id = ?',
    [portfolioId, userId],
    (err, portfolio) => {
      if (err || !portfolio) {
        return res.status(404).json({ error: 'Portfolio not found' });
      }

      db.run('DELETE FROM holdings WHERE portfolio_id = ?', [portfolioId], (err) => {
        if (err) {
          return res.status(500).json({ error: 'Failed to update holdings' });
        }

        if (holdings && holdings.length > 0) {
          const stmt = db.prepare(
            'INSERT INTO holdings (portfolio_id, symbol, weight, industry, supersector, sector, subsector) VALUES (?, ?, ?, ?, ?, ?, ?)'
          );

          holdings.forEach(holding => {
            stmt.run([
              portfolioId,
              holding.symbol,
              holding.weight,
              holding.industry,
              holding.supersector || null,
              holding.sector || null,
              holding.subsector || null
            ]);
          });

          stmt.finalize();
        }

        db.run(
          'UPDATE portfolios SET updated_at = CURRENT_TIMESTAMP WHERE id = ?',
          [portfolioId]
        );

        res.json({ success: true });
      });
    }
  );
});

// Backtest portfolio
app.post('/api/backtest/:id', authMiddleware, (req, res) => {
  const portfolioId = req.params.id;
  const userId = req.user.userId;
  const { timeHorizonMonths = 12 } = req.body;

  db.get(
    'SELECT * FROM portfolios WHERE id = ? AND user_id = ?',
    [portfolioId, userId],
    (err, portfolio) => {
      if (err) {
        console.error('Error fetching portfolio:', err);
        return res.status(500).json({ error: 'Database error', message: err.message });
      }
      if (!portfolio) {
        return res.status(404).json({ error: 'Portfolio not found' });
      }

      db.all(
        'SELECT * FROM holdings WHERE portfolio_id = ?',
        [portfolioId],
        (err, holdings) => {
          if (err) {
            console.error('Error fetching holdings:', err);
            return res.status(500).json({ error: 'Database error', message: err.message });
          }
          if (holdings.length === 0) {
            return res.status(400).json({ error: 'No holdings in portfolio' });
          }

          try {

          // Generate mock backtest results
          const endDate = new Date();
          const startDate = new Date();
          startDate.setMonth(startDate.getMonth() - timeHorizonMonths);

          // Get price data for each holding
          const priceDataBySymbol = {};
          holdings.forEach(holding => {
            priceDataBySymbol[holding.symbol] = generateMockPriceData(
              holding.symbol,
              timeHorizonMonths
            );
          });

          // Calculate portfolio value over time
          const portfolioValues = [];
          const dates = priceDataBySymbol[holdings[0].symbol].map(d => d.date);

          dates.forEach(date => {
            let portfolioValue = 0;
            holdings.forEach(holding => {
              const priceData = priceDataBySymbol[holding.symbol].find(d => d.date === date);
              if (priceData) {
                portfolioValue += (holding.weight / 100) * priceData.price;
              }
            });
            portfolioValues.push({
              date,
              value: parseFloat(portfolioValue.toFixed(2))
            });
          });

          // Calculate metrics
          const initialValue = portfolioValues[0].value;
          const finalValue = portfolioValues[portfolioValues.length - 1].value;
          const totalReturn = ((finalValue - initialValue) / initialValue) * 100;

          // Calculate volatility (standard deviation of daily returns)
          const returns = [];
          for (let i = 1; i < portfolioValues.length; i++) {
            const dailyReturn = (portfolioValues[i].value - portfolioValues[i - 1].value) / portfolioValues[i - 1].value;
            returns.push(dailyReturn);
          }
          const avgReturn = returns.reduce((a, b) => a + b, 0) / returns.length;
          const variance = returns.reduce((sum, r) => sum + Math.pow(r - avgReturn, 2), 0) / returns.length;
          const volatility = Math.sqrt(variance) * Math.sqrt(252) * 100; // Annualized

          // Calculate max drawdown
          let maxDrawdown = 0;
          let peak = portfolioValues[0].value;
          portfolioValues.forEach(point => {
            if (point.value > peak) {
              peak = point.value;
            }
            const drawdown = ((peak - point.value) / peak) * 100;
            if (drawdown > maxDrawdown) {
              maxDrawdown = drawdown;
            }
          });

          // Calculate Sharpe ratio (avoid division by zero)
          const sharpeRatio = volatility > 0 ? parseFloat((totalReturn / volatility).toFixed(2)) : 0;

          // Save backtest config
          db.run(
            `INSERT OR REPLACE INTO backtest_configs
             (portfolio_id, time_horizon_months, start_date, end_date)
             VALUES (?, ?, ?, ?)`,
            [portfolioId, timeHorizonMonths, startDate.toISOString().split('T')[0], endDate.toISOString().split('T')[0]]
          );

          res.json({
            portfolioValues,
            priceDataBySymbol,
            metrics: {
              totalReturn: parseFloat(totalReturn.toFixed(2)),
              volatility: parseFloat(volatility.toFixed(2)),
              maxDrawdown: parseFloat(maxDrawdown.toFixed(2)),
              sharpeRatio: sharpeRatio,
              initialValue: parseFloat(initialValue.toFixed(2)),
              finalValue: parseFloat(finalValue.toFixed(2))
            },
            holdings: holdings.map(h => ({
              symbol: h.symbol,
              weight: h.weight,
              industry: h.industry,
              supersector: h.supersector,
              sector: h.sector,
              subsector: h.subsector
            }))
          });
        } catch (error) {
          console.error('Error during backtest calculation:', error);
          return res.status(500).json({ error: 'Backtest calculation failed', message: error.message });
        }
        }
      );
    }
  );
});

// Delete portfolio
app.delete('/api/portfolios/:id', authMiddleware, (req, res) => {
  const portfolioId = req.params.id;
  const userId = req.user.userId;

  db.get(
    'SELECT * FROM portfolios WHERE id = ? AND user_id = ?',
    [portfolioId, userId],
    (err, portfolio) => {
      if (err || !portfolio) {
        return res.status(404).json({ error: 'Portfolio not found' });
      }

      db.run('DELETE FROM holdings WHERE portfolio_id = ?', [portfolioId]);
      db.run('DELETE FROM backtest_configs WHERE portfolio_id = ?', [portfolioId]);
      db.run('DELETE FROM portfolios WHERE id = ?', [portfolioId], (err) => {
        if (err) {
          return res.status(500).json({ error: 'Failed to delete portfolio' });
        }
        res.json({ success: true });
      });
    }
  );
});

// Serve React build in production
if (process.env.NODE_ENV === 'production') {
  const path = require('path');

  // Serve static files from React build
  app.use(express.static(path.join(__dirname, '../client/dist')));

  // Handle React routing, return all requests to React app
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
