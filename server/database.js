const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'portfolio.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  // Users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Portfolios table
  db.run(`
    CREATE TABLE IF NOT EXISTS portfolios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id)
    )
  `);

  // Portfolio holdings table
  db.run(`
    CREATE TABLE IF NOT EXISTS holdings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      portfolio_id INTEGER NOT NULL,
      symbol TEXT NOT NULL,
      weight REAL NOT NULL,
      industry TEXT NOT NULL,
      supersector TEXT,
      sector TEXT,
      subsector TEXT,
      FOREIGN KEY (portfolio_id) REFERENCES portfolios (id)
    )
  `);

  // Backtest configurations table
  db.run(`
    CREATE TABLE IF NOT EXISTS backtest_configs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      portfolio_id INTEGER NOT NULL,
      time_horizon_months INTEGER DEFAULT 12,
      start_date TEXT,
      end_date TEXT,
      FOREIGN KEY (portfolio_id) REFERENCES portfolios (id)
    )
  `);
});

module.exports = db;
