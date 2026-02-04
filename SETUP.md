# Portfolio Backtester - Setup Guide

## Quick Start

Follow these steps to get the application running:

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

### 2. Environment Setup

The `.env` file has been created for you with default values. For production, make sure to change the `JWT_SECRET` to a secure random string.

### 3. Run the Application

```bash
# Run both server and client concurrently
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000

### 4. First Time Usage

1. Open http://localhost:5173 in your browser
2. Click "Register" to create a new account
3. Log in with your credentials
4. Create your first portfolio by clicking "Create New Portfolio"

## Application Features

The portfolio creation workflow consists of 5 sequential steps:
1. **Select Themes** - Choose from the ICB classification hierarchy
2. **Select Securities** - Pick individual stocks from your themes
3. **Adjust Weights** - Set portfolio weights (must total 100%)
4. **Backtest Portfolio** - Run backtests to evaluate performance
5. **Save Portfolio** - Name and save your portfolio configuration

### Theme Selection
- Browse the full 4-level ICB classification hierarchy:
  - Industry → Supersector → Sector → Subsector
- **Hierarchical Selection**: Selecting a parent automatically selects all children
- **Cascading Deselection**: Unselecting a parent unselects all children
- Expand/collapse tree view for easy navigation
- Real-time selection summary showing counts at each level

### Security Selection
- Choose individual stocks from your selected themes
- View company symbols, names, and full classification paths
- See all available securities from selected nodes
- Clear indication of selected securities

### Weight Adjustment
- Manually adjust weights for each holding
- Use "Auto Balance" for equal weighting
- Weights must total 100%

### Backtesting
- Run backtests with adjustable time horizons (1 month to 10 years)
- View interactive charts showing portfolio value over time
- See performance metrics:
  - Total Return
  - Volatility (Annualized)
  - Maximum Drawdown
  - Sharpe Ratio
- Visualize portfolio allocation with pie charts

### Portfolio Management
- Save multiple portfolios
- View and compare different portfolio configurations
- Delete portfolios you no longer need

## Development

### Project Structure

```
app1/
├── server/              # Backend Express API
│   ├── index.js        # Main server file
│   ├── database.js     # SQLite database setup
│   ├── auth.js         # JWT authentication
│   └── icbData.js      # ICB structure and mock data
├── client/             # React frontend
│   ├── src/
│   │   ├── pages/      # Page components
│   │   ├── components/ # Reusable components
│   │   ├── services/   # API service layer
│   │   └── context/    # React context providers
│   └── package.json
└── package.json        # Root package.json
```

### Available Scripts

- `npm run dev` - Run both server and client in development mode
- `npm run server` - Run only the backend server
- `npm run client` - Run only the frontend client
- `npm run build` - Build the client for production

### Technology Stack

- **Frontend**: React 18, Tailwind CSS, Recharts, React Router, Axios
- **Backend**: Node.js, Express, SQLite, JWT, bcryptjs
- **Build Tools**: Vite

## Notes

- The application uses mock price data for backtesting demonstrations
- In a production environment, you would integrate with a real financial data API (e.g., Alpha Vantage, Yahoo Finance, or Bloomberg)
- The database is SQLite for simplicity - consider PostgreSQL for production
- Make sure to change the JWT_SECRET in production environments

## Troubleshooting

### Port Already in Use

If port 3000 or 5173 is already in use, you can change them:
- Backend: Edit `PORT` in `.env`
- Frontend: Edit `server.port` in `client/vite.config.js`

### Database Issues

If you encounter database issues, delete `portfolio.db` and restart the server to recreate it.

### Dependencies

Make sure you have Node.js 16+ and npm installed on your system.
