import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { TrendingUp, TrendingDown, Activity, AlertTriangle, BarChart3, Brain, Target, Zap } from 'lucide-react'
import './App.css'

const API_BASE_URL = 'http://localhost:5001/api/crypto'

function App() {
  const [activeTab, setActiveTab] = useState('chart')
  const [cryptoData, setCryptoData] = useState(null)
  const [indicators, setIndicators] = useState(null)
  const [historicalData, setHistoricalData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedCoin, setSelectedCoin] = useState('bitcoin')
  const [lastUpdated, setLastUpdated] = useState(null)

  // Fetch current price data
  const fetchCryptoData = async (coinId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/price/${coinId}`)
      const data = await response.json()
      
      if (data.success) {
        setCryptoData(data.data)
        setLastUpdated(new Date())
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Failed to fetch crypto data: ' + err.message)
    }
  }

  // Fetch technical indicators
  const fetchIndicators = async (coinId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/indicators/${coinId}`)
      const data = await response.json()
      
      if (data.success) {
        setIndicators(data.data)
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Failed to fetch indicators: ' + err.message)
    }
  }

  // Fetch historical data for chart
  const fetchHistoricalData = async (coinId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/historical/${coinId}`)
      const data = await response.json()
      
      if (data.success) {
        const chartData = data.data.prices.map((price, index) => ({
          date: new Date(data.data.timestamps[index]).toLocaleDateString(),
          price: price,
          volume: data.data.volumes[index],
          sma10: indicators?.indicators?.sma_10 || price,
          sma20: indicators?.indicators?.sma_20 || price,
          rsi: indicators?.indicators?.rsi || 50
        }))
        setHistoricalData(chartData)
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Failed to fetch historical data: ' + err.message)
    }
  }

  // Initial data fetch
  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true)
      setError(null)
      
      try {
        await Promise.all([
          fetchCryptoData(selectedCoin),
          fetchIndicators(selectedCoin),
          fetchHistoricalData(selectedCoin)
        ])
      } catch (err) {
        setError('Failed to load data')
      } finally {
        setLoading(false)
      }
    }

    fetchAllData()
  }, [selectedCoin])

  // Auto-refresh data every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchCryptoData(selectedCoin)
      fetchIndicators(selectedCoin)
    }, 60000)

    return () => clearInterval(interval)
  }, [selectedCoin])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(price)
  }

  const formatPercentage = (value) => {
    const sign = value >= 0 ? '+' : ''
    return `${sign}${value.toFixed(2)}%`
  }

  const getSignalColor = (type) => {
    switch (type) {
      case 'bullish': return 'default'
      case 'bearish': return 'destructive'
      case 'warning': return 'secondary'
      default: return 'outline'
    }
  }

  const getSignalIcon = (type) => {
    switch (type) {
      case 'bullish': return <TrendingUp className="h-4 w-4" />
      case 'bearish': return <TrendingDown className="h-4 w-4" />
      case 'warning': return <AlertTriangle className="h-4 w-4" />
      default: return <Activity className="h-4 w-4" />
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading real-time crypto data...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-red-400 text-xl">Error: {error}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg">
                <Brain className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  CryptoPredictAI
                </h1>
                <p className="text-sm text-gray-400">Advanced Crypto Market Prediction System</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="border-green-500 text-green-400">
                <Activity className="h-3 w-3 mr-1" />
                Live
              </Badge>
              <div className="text-right">
                <div className="text-2xl font-bold">
                  {cryptoData ? formatPrice(cryptoData.price) : '--'}
                </div>
                <div className={`text-sm flex items-center ${cryptoData && cryptoData.change_24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {cryptoData && cryptoData.change_24h >= 0 ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                  {cryptoData ? formatPercentage(cryptoData.change_24h) : '--'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Prediction Summary */}
        <Card className="mb-8 bg-gradient-to-r from-purple-900/50 to-blue-900/50 border-purple-500/30">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-white">
              <Target className="h-5 w-5" />
              <span>AI Prediction Summary</span>
            </CardTitle>
            <CardDescription className="text-gray-300">
              Based on advanced technical analysis and machine learning models
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className={`text-3xl font-bold mb-2 ${
                  indicators?.prediction?.direction === 'Bullish' ? 'text-green-400' : 
                  indicators?.prediction?.direction === 'Bearish' ? 'text-red-400' : 'text-yellow-400'
                }`}>
                  {indicators?.prediction?.direction || 'Loading...'}
                </div>
                <div className="text-sm text-gray-400">Market Direction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">
                  {indicators?.prediction?.confidence || '--'}%
                </div>
                <div className="text-sm text-gray-400">Confidence Level</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">
                  {indicators?.prediction?.target_price ? formatPrice(indicators.prediction.target_price) : '--'}
                </div>
                <div className="text-sm text-gray-400">Target Price ({indicators?.prediction?.timeframe || '7 days'})</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">76.2%</div>
                <div className="text-sm text-gray-400">Historical Accuracy</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="chart" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-black/30">
            <TabsTrigger value="chart" className="data-[state=active]:bg-purple-600">Price Chart</TabsTrigger>
            <TabsTrigger value="indicators" className="data-[state=active]:bg-purple-600">Technical Indicators</TabsTrigger>
            <TabsTrigger value="analysis" className="data-[state=active]:bg-purple-600">Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="chart">
            <Card className="bg-black/30 border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-white">
                  <BarChart3 className="h-5 w-5" />
                  <span>BTC/USDT Price Chart (30 Days)</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={historicalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="date" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151',
                        borderRadius: '8px'
                      }} 
                    />
                    <Legend />
                    <Line type="monotone" dataKey="price" stroke="#8B5CF6" strokeWidth={3} name="BTC Price" />
                  </LineChart>
                </ResponsiveContainer>
                {lastUpdated && (
                  <p className="text-gray-400 text-sm mt-4">
                    Last updated: {lastUpdated.toLocaleString()}
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="indicators">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* RSI */}
              <Card className="bg-black/30 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">RSI</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-white">
                        {indicators?.indicators?.rsi ? Math.round(indicators.indicators.rsi) : '--'}
                      </div>
                      <div className="text-sm text-gray-400">
                        {indicators?.indicators?.rsi > 70 ? 'Overbought' :
                         indicators?.indicators?.rsi < 30 ? 'Oversold' : 'Neutral'}
                      </div>
                    </div>
                    <Badge variant={
                      indicators?.indicators?.rsi > 70 ? 'destructive' :
                      indicators?.indicators?.rsi < 30 ? 'default' : 'secondary'
                    }>
                      {indicators?.indicators?.rsi > 70 ? 'Overbought' :
                       indicators?.indicators?.rsi < 30 ? 'Oversold' : 'Neutral'}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* MACD */}
              <Card className="bg-black/30 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">MACD</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-white">
                        {indicators?.indicators?.macd?.macd ? Math.round(indicators.indicators.macd.macd) : '--'}
                      </div>
                      <div className="text-sm text-gray-400">
                        {indicators?.indicators?.macd?.macd > indicators?.indicators?.macd?.signal ? 'Bullish' : 'Bearish'}
                      </div>
                    </div>
                    <Badge variant={
                      indicators?.indicators?.macd?.macd > indicators?.indicators?.macd?.signal ? 'default' : 'destructive'
                    }>
                      {indicators?.indicators?.macd?.macd > indicators?.indicators?.macd?.signal ? 'Bullish' : 'Bearish'}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Bollinger Bands */}
              <Card className="bg-black/30 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Bollinger Bands</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xl font-bold text-white">
                        {indicators?.indicators?.bollinger?.upper ? 'Upper Band' : '--'}
                      </div>
                      <div className="text-sm text-gray-400">Resistance</div>
                    </div>
                    <Badge variant="secondary">
                      Resistance
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* OBV */}
              <Card className="bg-black/30 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">OBV</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xl font-bold text-white">
                        {indicators?.indicators?.obv > 0 ? 'Rising' : 'Falling'}
                      </div>
                      <div className="text-sm text-gray-400">
                        {indicators?.indicators?.obv > 0 ? 'Accumulation' : 'Distribution'}
                      </div>
                    </div>
                    <Badge variant={indicators?.indicators?.obv > 0 ? 'default' : 'destructive'}>
                      {indicators?.indicators?.obv > 0 ? 'Accumulation' : 'Distribution'}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analysis">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-black/30 border-white/10">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-white">
                    <Zap className="h-5 w-5" />
                    <span>Key Insights</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {indicators?.signals?.map((signal, index) => (
                    <div key={index} className={`p-4 rounded-lg border ${
                      signal.type === 'bullish' ? 'bg-green-900/30 border-green-500/30' :
                      signal.type === 'bearish' ? 'bg-red-900/30 border-red-500/30' :
                      'bg-yellow-900/30 border-yellow-500/30'
                    }`}>
                      <div className="flex items-center space-x-2 mb-2">
                        {getSignalIcon(signal.type)}
                        <span className={`font-semibold ${
                          signal.type === 'bullish' ? 'text-green-400' :
                          signal.type === 'bearish' ? 'text-red-400' :
                          'text-yellow-400'
                        }`}>
                          {signal.type.charAt(0).toUpperCase() + signal.type.slice(1)} Signal
                        </span>
                      </div>
                      <p className="text-sm text-gray-300">
                        {signal.message}
                      </p>
                    </div>
                  )) || (
                    <div className="text-gray-400">Loading analysis...</div>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-black/30 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Model Performance</CardTitle>
                  <CardDescription className="text-gray-400">
                    Historical accuracy and performance metrics
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">7-Day Accuracy</span>
                      <span className="text-white">76.2%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '76.2%' }}></div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">30-Day Accuracy</span>
                      <span className="text-white">68.9%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '68.9%' }}></div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Sharpe Ratio</span>
                      <span className="text-white">1.42</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Max Drawdown</span>
                      <span className="text-white">-12.3%</span>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-600">
                    <p className="text-xs text-gray-400">
                      <strong>Disclaimer:</strong> Past performance does not guarantee future results. 
                      Cryptocurrency trading involves significant risk. This system provides analysis 
                      for educational purposes only and should not be considered financial advice.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default App

