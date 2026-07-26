# Financely - AI Based Financial Adviser & Market Tracker

Financely is a modern full-stack AI-based financial adviser and portfolio management tracker designed to make stock market analytics, technical indicators, and AI financial sentiment accessible to everyone.

![Financely Demo](https://img.shields.io/badge/Status-Upgraded-success) ![Python](https://img.shields.io/badge/Python-3.12+-blue) ![FastAPI](https://img.shields.io/badge/FastAPI-v0.139+-green) ![Vite](https://img.shields.io/badge/Frontend-Vite%2BReact-646CFF)

---

## 🚀 Key Features

1. **Real-time Market Data & Interactive Charts**
   - Live ticker lookup, interactive candlestick & line charts (powered by Chart.js & yfinance).
   - High/Low stats, volume tracking, market cap, P/E ratios, and price percentage changes.

2. **Technical Analysis Indicators**
   - **RSI** (Relative Strength Index)
   - **MACD** & Signal line crossover analysis
   - **EMA / SMA** (Exponential and Simple Moving Averages)
   - **OBV** (On-Balance Volume)
   - **Pivot Points** & Support/Resistance calculation

3. **Fundamental Analysis & Valuation**
   - **Piotroski F-Score**: 9-criterion fundamental analysis scoring system.
   - Financial statement breakdown and strength classification.

4. **AI Financial Adviser & Sentiment Analysis**
   - Integrated AI financial advisor assistant for real-time market Q&A, asset allocation advice, and trading strategies.
   - Financial sentiment analysis engine evaluating news headlines and market trends.

5. **Portfolio & Watchlist Manager**
   - Add/remove stocks, track target prices, record purchase price vs live price with automatic P&L and ROI performance metrics.

---

## 🛠️ Architecture & Tech Stack

- **Backend**: Python FastAPI (Async, REST API), Uvicorn server, `yfinance`, `pandas`, `numpy`, `torch`, `transformers`.
- **Frontend**: Vite + React, Tailwind / Vanilla CSS design system, Lucide icons, Chart.js / Financial Canvas.

---

## ⚙️ Running Locally

### 1. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
pip install -r requirements.txt

# Start FastAPI application
python main.py
```
Backend will start on `http://localhost:8000`. API docs available at `http://localhost:8000/docs`.

### 2. Frontend Setup
```bash
# Open a new terminal in project root
cd frontend

# Install Node dependencies
npm install

# Start Vite development server
npm run dev
```
Frontend application will run on `http://localhost:5173`.

---

## 📊 Technical Indicators Overview

| Indicator | Type | Purpose |
|---|---|---|
| **RSI** | Oscillator | Measures momentum & overbought (>70) / oversold (<30) levels |
| **MACD** | Trend/Momentum | Captures trend changes via MACD vs Signal line cross |
| **SMA / EMA** | Trend | Smoothes price action to identify direction & dynamic support |
| **OBV** | Volume | Uses volume flow to predict price movements |
| **Piotroski Score** | Fundamental | Evaluates company financial strength on a 0-9 scale |

---

## 📜 License

MIT License. See [LICENSE](file:///C:/Users/Teja%20Dithya/Music/financemarkettracker/LICENSE) for details.
