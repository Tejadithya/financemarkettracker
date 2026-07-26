import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, TrendingDown, Search, LineChart, Cpu, 
  Layers, ShieldAlert, Award, ArrowUpRight, ArrowDownRight, 
  Activity, DollarSign, PieChart, RefreshCw, Send, Sparkles, CheckCircle2, BookmarkPlus
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const API_BASE = "http://localhost:8000/api";

export default function App() {
  const [symbol, setSymbol] = useState('AAPL');
  const [searchInput, setSearchInput] = useState('');
  const [quote, setQuote] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // AI Advisor state
  const [aiQuery, setAiQuery] = useState('');
  const [aiMessages, setAiMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! I am your Financely AI Adviser. Ask me for technical indicator breakdowns, Piotroski fundamental analysis, or risk-managed trade setups.'
    }
  ]);
  const [aiLoading, setAiLoading] = useState(false);

  // Watchlist state
  const [watchlist, setWatchlist] = useState(['AAPL', 'TSLA', 'MSFT', 'NVDA', 'GOOGL']);

  // Fetch Stock Quote & History
  const fetchStockData = async (tickerSymbol) => {
    setLoading(true);
    setError(null);
    try {
      const qRes = await fetch(`${API_BASE}/stock/quote?symbol=${tickerSymbol}`);
      if (!qRes.ok) throw new Error(`Could not fetch data for ${tickerSymbol}`);
      const qData = await qRes.json();

      const hRes = await fetch(`${API_BASE}/stock/history?symbol=${tickerSymbol}&period=6mo`);
      const hData = hRes.ok ? await hRes.json() : { history: [] };

      setQuote(qData);
      setHistory(hData.history || []);
      setSymbol(tickerSymbol);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStockData(symbol);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      fetchStockData(searchInput.trim().toUpperCase());
      setSearchInput('');
    }
  };

  const handleAiSubmit = async (e) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;

    const userText = aiQuery;
    setAiMessages(prev => [...prev, { role: 'user', text: userText }]);
    setAiQuery('');
    setAiLoading(true);

    try {
      const res = await fetch(`${API_BASE}/ai/advise`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userText, symbol: symbol })
      });
      const data = await res.json();
      setAiMessages(prev => [
        ...prev,
        { role: 'assistant', text: data.advice, actions: data.recommended_actions }
      ]);
    } catch (err) {
      setAiMessages(prev => [
        ...prev,
        { role: 'assistant', text: 'Financial AI backend temporarily offline. Please ensure server is running on port 8000.' }
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  const toggleWatchlist = (sym) => {
    if (watchlist.includes(sym)) {
      setWatchlist(watchlist.filter(item => item !== sym));
    } else {
      setWatchlist([...watchlist, sym]);
    }
  };

  // Prepare Chart Data
  const chartData = {
    labels: history.map(h => h.date),
    datasets: [
      {
        label: `${symbol} Price ($)`,
        data: history.map(h => h.close),
        borderColor: '#00f2fe',
        backgroundColor: 'rgba(0, 242, 254, 0.1)',
        fill: true,
        tension: 0.3,
        borderWidth: 2,
        pointRadius: 0,
      },
      {
        label: 'SMA 20',
        data: history.map(h => h.sma_20),
        borderColor: '#f59e0b',
        borderWidth: 1.5,
        pointRadius: 0,
        borderDash: [4, 4]
      },
      {
        label: 'EMA 20',
        data: history.map(h => h.ema_20),
        borderColor: '#7928ca',
        borderWidth: 1.5,
        pointRadius: 0,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: '#8b949e', font: { family: 'Inter' } }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: '#182030',
        titleColor: '#00f2fe',
        bodyColor: '#f0f6fc',
        borderColor: '#26334d',
        borderWidth: 1
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(38, 51, 77, 0.4)' },
        ticks: { color: '#6e7681', maxTicksLimit: 8 }
      },
      y: {
        grid: { color: 'rgba(38, 51, 77, 0.4)' },
        ticks: { color: '#6e7681' }
      }
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header Bar */}
      <header style={{
        background: 'rgba(18, 24, 36, 0.9)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--border-color)',
        padding: '1rem 2rem',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            background: 'linear-gradient(135deg, #00f2fe, #4facfe)',
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#000',
            fontWeight: 'bold'
          }}>
            <Activity size={22} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.5px' }}>
              FINANCELY <span className="text-gradient">AI</span>
            </h1>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Market Intelligence & Advisor Engine</p>
          </div>
        </div>

        {/* Stock Search Input */}
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', width: '360px' }}>
          <div style={{ position: 'relative', width: '100%' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input 
              type="text" 
              className="input-styled" 
              placeholder="Search Symbol (e.g. AAPL, TSLA, NVDA)..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              style={{ width: '100%', paddingLeft: '38px' }}
            />
          </div>
          <button type="submit" className="btn-primary">Search</button>
        </form>
      </header>

      {/* Main Body Grid */}
      <main style={{ padding: '2rem', flex: 1, maxWidth: '1600px', margin: '0 auto', width: '100%' }}>
        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.4)',
            color: '#ef4444',
            padding: '1rem',
            borderRadius: '12px',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <ShieldAlert size={20} />
            <span>{error}</span>
          </div>
        )}

        {/* Watchlist Quick Tickers */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
          {watchlist.map(item => (
            <button 
              key={item}
              onClick={() => fetchStockData(item)}
              style={{
                background: item === symbol ? 'rgba(0, 242, 254, 0.15)' : 'var(--bg-card)',
                border: item === symbol ? '1px solid var(--accent-cyan)' : '1px solid var(--border-color)',
                color: item === symbol ? 'var(--accent-cyan)' : 'var(--text-primary)',
                padding: '0.4rem 1rem',
                borderRadius: '20px',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                transition: 'all 0.2s'
              }}
            >
              <span>{item}</span>
              {item === symbol && <CheckCircle2 size={14} />}
            </button>
          ))}
        </div>

        {/* Overview Row */}
        {quote && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
            {/* Price Card */}
            <div className="glass-panel" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                <span>Live Price</span>
                <span className="tag-badge tag-bullish">{quote.symbol}</span>
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 800, margin: '0.4rem 0', fontFamily: 'var(--font-mono)' }}>
                ${quote.price}
              </div>
              <div style={{
                color: quote.change >= 0 ? 'var(--accent-green)' : 'var(--accent-red)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontWeight: 600,
                fontSize: '0.9rem'
              }}>
                {quote.change >= 0 ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}
                <span>{quote.change > 0 ? `+${quote.change}` : quote.change} ({quote.percent_change}%)</span>
              </div>
            </div>

            {/* Technical Signal Card */}
            <div className="glass-panel" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                <span>Technical Alignment</span>
                <Sparkles size={16} color="var(--accent-cyan)" />
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0.6rem 0', color: 'var(--text-primary)' }}>
                {quote.indicators.signal_summary}
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <span className={`tag-badge ${quote.sentiment.label === 'Bullish' ? 'tag-bullish' : (quote.sentiment.label === 'Bearish' ? 'tag-bearish' : 'tag-neutral')}`}>
                  Sentiment: {quote.sentiment.label}
                </span>
              </div>
            </div>

            {/* RSI Indicator Card */}
            <div className="glass-panel" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                <span>RSI (14 Period)</span>
                <Activity size={16} color="var(--accent-yellow)" />
              </div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, margin: '0.4rem 0', fontFamily: 'var(--font-mono)' }}>
                {quote.indicators.rsi_14}
              </div>
              <div style={{ fontSize: '0.8rem', color: quote.indicators.rsi_14 > 70 ? 'var(--accent-red)' : (quote.indicators.rsi_14 < 30 ? 'var(--accent-green)' : 'var(--text-secondary)') }}>
                {quote.indicators.rsi_14 > 70 ? 'Overbought (>70)' : (quote.indicators.rsi_14 < 30 ? 'Oversold (<30)' : 'Normal Range (30-70)')}
              </div>
            </div>

            {/* Piotroski F-Score Card */}
            <div className="glass-panel" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                <span>Piotroski F-Score</span>
                <Award size={16} color="var(--accent-purple)" />
              </div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, margin: '0.4rem 0', color: 'var(--accent-purple)', fontFamily: 'var(--font-mono)' }}>
                {quote.indicators.piotroski_f_score} / 9
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Fundamental Financial Strength
              </div>
            </div>
          </div>
        )}

        {/* Mid Section: Chart + Technical Breakdown */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
          {/* Main Interactive Chart */}
          <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div>
                <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Market Price & Moving Averages</h2>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Historical price action with dynamic SMA 20 & EMA 20 indicators</p>
              </div>
              <button onClick={() => toggleWatchlist(symbol)} className="btn-secondary">
                <BookmarkPlus size={16} />
                {watchlist.includes(symbol) ? 'In Watchlist' : '+ Watchlist'}
              </button>
            </div>
            
            <div style={{ height: '360px', width: '100%' }}>
              {history.length > 0 ? (
                <Line data={chartData} options={chartOptions} />
              ) : (
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                  Loading market price timeline...
                </div>
              )}
            </div>
          </div>

          {/* Key Stats Panel */}
          <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              Key Analytics & Levels
            </h2>

            {quote && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>52-Week Range:</span>
                  <span style={{ fontFamily: 'var(--font-mono)' }}>${quote.low_52w} - ${quote.high_52w}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>MACD Line:</span>
                  <span style={{ fontFamily: 'var(--font-mono)' }}>{quote.indicators.macd}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>MACD Signal:</span>
                  <span style={{ fontFamily: 'var(--font-mono)' }}>{quote.indicators.macd_signal}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Pivot Point:</span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)' }}>${quote.indicators.pivot_point}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Resistance 1:</span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-green)' }}>${quote.indicators.resistance_1}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Support 1:</span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-red)' }}>${quote.indicators.support_1}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>P/E Ratio:</span>
                  <span>{quote.pe_ratio}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom AI Financial Adviser Interface */}
        <div className="glass-panel glass-panel-glow" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Cpu color="var(--accent-cyan)" size={24} />
            <div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>AI Financial Adviser Assistant</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Ask strategy questions, trade analysis, or portfolio allocations for {symbol}</p>
            </div>
          </div>

          <div style={{
            background: 'var(--bg-secondary)',
            borderRadius: '12px',
            padding: '1rem',
            maxHeight: '220px',
            overflowY: 'auto',
            marginBottom: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem'
          }}>
            {aiMessages.map((msg, i) => (
              <div key={i} style={{
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                background: msg.role === 'user' ? 'rgba(0, 242, 254, 0.15)' : 'var(--bg-card)',
                border: msg.role === 'user' ? '1px solid rgba(0, 242, 254, 0.3)' : '1px solid var(--border-color)',
                padding: '0.75rem 1rem',
                borderRadius: '12px',
                maxWidth: '85%',
                fontSize: '0.9rem'
              }}>
                <div style={{ fontWeight: 600, fontSize: '0.75rem', color: msg.role === 'user' ? 'var(--accent-cyan)' : 'var(--accent-purple)', marginBottom: '0.25rem' }}>
                  {msg.role === 'user' ? 'You' : 'Financely AI'}
                </div>
                <div>{msg.text}</div>
                {msg.actions && (
                  <div style={{ marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border-color)', fontSize: '0.8rem' }}>
                    <div style={{ fontWeight: 600, color: 'var(--accent-cyan)', marginBottom: '0.25rem' }}>Suggested Action Steps:</div>
                    {msg.actions.map((act, idx) => (
                      <div key={idx} style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        • {act}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {aiLoading && (
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>AI is computing trade analysis...</div>
            )}
          </div>

          <form onSubmit={handleAiSubmit} style={{ display: 'flex', gap: '0.75rem' }}>
            <input 
              type="text" 
              className="input-styled" 
              placeholder={`Ask AI about ${symbol} momentum, risk management, or Piotroski score...`}
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn-primary">
              <Send size={16} />
              <span>Ask AI</span>
            </button>
          </form>
        </div>
      </main>

      <footer style={{
        textAlign: 'center',
        padding: '1.25rem',
        borderTop: '1px solid var(--border-color)',
        color: 'var(--text-muted)',
        fontSize: '0.8rem'
      }}>
        Financely AI Market Adviser & Tracker v2.0 • Upgraded Stack FastAPI + React Vite
      </footer>
    </div>
  );
}
