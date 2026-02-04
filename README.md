# Portfolio Backtester

A professional financial portfolio backtesting application for equity basket analysis based on the full ICB (Industry Classification Benchmark) classification structure.

## Features

- **User Authentication**: Secure register/login system with JWT tokens
- **Hierarchical Theme Selection**: Full 4-level ICB classification hierarchy
  - 11 Industries
  - 20+ Supersectors
  - 45+ Sectors
  - 170+ Subsectors
- **Cascading Selection**: Select parent nodes to automatically select all children
- **Security Selection**: Choose individual stocks from selected themes
- **Portfolio Weight Management**: Intuitive weight adjustment with auto-balance feature
- **Advanced Backtesting**: Adjustable time horizons with comprehensive metrics
- **Portfolio Persistence**: Save and load multiple portfolio configurations

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   cd client && npm install && cd ..
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Run the application:
   ```bash
   npm run dev
   ```

The server will run on http://localhost:3000 and the client on http://localhost:5173

## Tech Stack

- **Frontend**: React, Tailwind CSS, Recharts
- **Backend**: Node.js, Express
- **Database**: SQLite
- **Authentication**: JWT

## Project Structure

```
├── server/          # Backend API
├── client/          # React frontend
├── package.json     # Root dependencies
└── README.md
```
