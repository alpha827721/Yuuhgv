// Mock Data for Trading Platform

const mockData = {
  user: {
    id: 1,
    name: 'Marco Rossi',
    email: 'marco.rossi@email.com',
    joinDate: '2022-01-15',
    accountStatus: 'active',
    verified: true
  },

  portfolio: {
    totalBalance: 50000,
    dailyChange: 2345.50,
    dailyChangePercent: 4.69,
    ytdReturn: 18.5,
    buyingPower: 125000
  },

  positions: [
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      qty: 100,
      avgCost: 180.00,
      currentPrice: 185.50,
      value: 18500,
      change: 5.2
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft Corp.',
      qty: 75,
      avgCost: 197.50,
      currentPrice: 203.45,
      value: 15258.75,
      change: 3.1
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      qty: 50,
      avgCost: 246.00,
      currentPrice: 242.10,
      value: 12105,
      change: -1.8
    }
  ],

  markets: [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 185.50, change: 5.2, volume: '52.3M' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 203.45, change: 3.1, volume: '24.5M' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 242.10, change: -1.8, volume: '18.2M' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 156.80, change: 2.4, volume: '41.3M' },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 312.50, change: 8.5, volume: '103.5M' }
  ],

  orders: [
    { id: 1, symbol: 'AAPL', type: 'buy', qty: 50, price: 180.00, status: 'filled', date: '2024-11-15' },
    { id: 2, symbol: 'MSFT', type: 'buy', qty: 75, price: 197.50, status: 'filled', date: '2024-11-14' },
    { id: 3, symbol: 'GOOGL', type: 'sell', qty: 25, price: 250.00, status: 'pending', date: '2024-11-15' }
  ]
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = mockData;
}
