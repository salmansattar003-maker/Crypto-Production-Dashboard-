import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { TrendingUp, TrendingDown, Activity, AlertTriangle, BarChart3, Brain, Target, Zap } from 'lucide-react'
import './App.css'

// Mock data for demonstration
const mockPriceData = [
  { date: '2024-01-01', price: 42000, sma10: 41500, sma20: 41000, rsi: 65 },
  { date: '2024-01-02', price: 43200, sma10: 42100, sma20: 41200, rsi: 68 },
  { date: '2024-01-03', price: 44500, sma10: 42800, sma20: 41500, rsi: 72 },
  { date: '2024-01-04', price: 43800, sma10: 43200, sma20: 41800, rsi: 70 },
  { date: '2024-01-05', price: 45200, sma10: 43900, sma20: 42200, rsi: 75 },
  { date: '2024-01-06', price: 46100, sma10: 44600, sma20: 42600, rsi: 78 },
  { date: '2024-01-07', price: 47300, sma10: 45400, sma20: 43100, rsi: 82 },
]

const mockIndicators = {
  rsi: { value: 78, signal: 'Overbought', color: 'destructive' },
  macd: { value: 1250, signal: 'Bullish', color: 'default' },
  bb: { value: 'Upper Band', signal: 'Resistance', color: 'secondary' },
  obv: { value: 'Rising', signal: 'Accumulation', color: 'default' }
}

const mockPrediction = {
  direction: 'Bullish',
  confidence: 72.5,
  timeframe: '7 days',
  targetPrice: 52000,
  accuracy: '76.2%'
}

function App() {
  const [currentPrice, setCurrentPrice] = useState(47300)
  const [priceChange, setPriceChange] = useState(2.3)

  useEffect(() => {
    // Simulate real-time price updates
    const interval = setInterval(() => {
      const change = (Math.random() - 0.5) * 1000
      setCurrentPrice(prev => Math.max(prev + change, 30000))
      setPriceChange((Math.random() - 0.5) * 5)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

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
                  ${currentPrice.toLocaleString()}
                </div>
                <div className={`text-sm flex items-center ${priceChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {priceChange >= 0 ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                  {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(2)}%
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
                <div className="text-3xl font-bold text-green-400 mb-2">{mockPrediction.direction}</div>
                <div className="text-sm text-gray-400">Market Direction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">{mockPrediction.confidence}%</div>
                <div className="text-sm text-gray-400">Confidence Level</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">${mockPrediction.targetPrice.toLocaleString()}</div>
                <div className="text-sm text-gray-400">Target Price ({mockPrediction.timeframe})</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">{mockPrediction.accuracy}</div>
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
                  <span>BTC/USDT Price Chart with Moving Averages</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={mockPriceData}>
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
                    <Line type="monotone" dataKey="sma10" stroke="#10B981" strokeWidth={2} name="SMA 10" />
                    <Line type="monotone" dataKey="sma20" stroke="#F59E0B" strokeWidth={2} name="SMA 20" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="indicators">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(mockIndicators).map(([key, indicator]) => (
                <Card key={key} className="bg-black/30 border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white uppercase">{key}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold text-white">{indicator.value}</div>
                        <div className="text-sm text-gray-400">{indicator.signal}</div>
                      </div>
                      <Badge variant={indicator.color} className="ml-2">
                        {indicator.signal}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              <Card className="bg-black/30 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">RSI Chart</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={mockPriceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="date" stroke="#9CA3AF" />
                      <YAxis domain={[0, 100]} stroke="#9CA3AF" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1F2937', 
                          border: '1px solid #374151',
                          borderRadius: '8px'
                        }} 
                      />
                      <Area type="monotone" dataKey="rsi" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.3} />
                    </AreaChart>
                  </ResponsiveContainer>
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
                  <div className="p-4 bg-green-900/30 border border-green-500/30 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-green-400" />
                      <span className="font-semibold text-green-400">Bullish Signal</span>
                    </div>
                    <p className="text-sm text-gray-300">
                      Short-term moving average (SMA 10) has crossed above long-term moving average (SMA 20), indicating potential upward momentum.
                    </p>
                  </div>
                  
                  <div className="p-4 bg-yellow-900/30 border border-yellow-500/30 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-400" />
                      <span className="font-semibold text-yellow-400">Overbought Warning</span>
                    </div>
                    <p className="text-sm text-gray-300">
                      RSI is above 70, suggesting the asset may be overbought. Consider waiting for a pullback before entering.
                    </p>
                  </div>
                  
                  <div className="p-4 bg-blue-900/30 border border-blue-500/30 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Activity className="h-4 w-4 text-blue-400" />
                      <span className="font-semibold text-blue-400">Volume Analysis</span>
                    </div>
                    <p className="text-sm text-gray-300">
                      On-Balance Volume (OBV) shows accumulation pattern, supporting the bullish price movement.
                    </p>
                  </div>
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

