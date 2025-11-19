// Theme Management
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = htmlElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  htmlElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
});

// Page Navigation
const navItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');
const pageTitle = document.getElementById('pageTitle');

const pageNames = {
  dashboard: 'Dashboard',
  markets: 'Mercati',
  portfolio: 'Portfolio',
  orders: 'Ordini',
  profile: 'Profilo'
};

navItems.forEach(item => {
  item.addEventListener('click', () => {
    const pageName = item.dataset.page;

    // Update active nav item
    navItems.forEach(nav => nav.classList.remove('active'));
    item.classList.add('active');

    // Update active page
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(pageName + '-page').classList.add('active');

    // Update page title
    pageTitle.textContent = pageNames[pageName] || 'Dashboard';
  });
});

// Initialize Markets Page
function initMarketsPage() {
  const marketsList = document.getElementById('marketsList');

  const markets = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 185.50, change: 5.2, volume: '52.3M' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 203.45, change: 3.1, volume: '24.5M' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 242.10, change: -1.8, volume: '18.2M' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 156.80, change: 2.4, volume: '41.3M' },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 312.50, change: 8.5, volume: '103.5M' },
    { symbol: 'META', name: 'Meta Platforms Inc.', price: 412.20, change: 6.2, volume: '15.8M' }
  ];

  function renderMarkets(filtered = markets) {
    marketsList.innerHTML = filtered.map(market => `
      <div class="market-card">
        <div class="market-card-header">
          <div>
            <div class="market-symbol">${market.symbol}</div>
            <div class="market-name">${market.name}</div>
          </div>
        </div>
        <div class="market-price">$${market.price.toFixed(2)}</div>
        <div class="market-stats">
          <div class="market-stat">
            <div class="market-stat-label">Cambio</div>
            <div class="market-stat-value ${market.change >= 0 ? 'positive' : 'negative'}">
              ${market.change >= 0 ? '+' : ''}${market.change}%
            </div>
          </div>
          <div class="market-stat">
            <div class="market-stat-label">Volume</div>
            <div class="market-stat-value">${market.volume}</div>
          </div>
        </div>
      </div>
    `).join('');
  }

  renderMarkets();

  // Search functionality
  const marketSearch = document.getElementById('marketSearch');
  marketSearch.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = markets.filter(m => 
      m.symbol.toLowerCase().includes(query) || 
      m.name.toLowerCase().includes(query)
    );
    renderMarkets(filtered);
  });
}

// Initialize Portfolio Page
function initPortfolioPage() {
  const positionsList = document.getElementById('positionsList');

  const positions = [
    { symbol: 'AAPL', qty: 100, avgCost: 180.00, currentPrice: 185.50 },
    { symbol: 'MSFT', qty: 75, avgCost: 197.50, currentPrice: 203.45 },
    { symbol: 'GOOGL', qty: 50, avgCost: 246.00, currentPrice: 242.10 },
    { symbol: 'AMZN', qty: 30, avgCost: 153.00, currentPrice: 156.80 },
    { symbol: 'TSLA', qty: 20, avgCost: 287.50, currentPrice: 312.50 }
  ];

  positionsList.innerHTML = positions.map(pos => {
    const value = pos.qty * pos.currentPrice;
    const cost = pos.qty * pos.avgCost;
    const pl = value - cost;
    const plPercent = (pl / cost) * 100;

    return `
      <div class="position-item">
        <div class="position-symbol">${pos.symbol}</div>
        <div class="position-qty">${pos.qty} azioni</div>
        <div class="position-value">$${value.toFixed(2)}</div>
        <div class="position-change ${pl >= 0 ? 'positive' : 'negative'}">
          ${pl >= 0 ? '+' : ''}$${pl.toFixed(2)} (${plPercent.toFixed(2)}%)
        </div>
      </div>
    `;
  }).join('');
}

// Initialize Orders Page
function initOrdersPage() {
  const ordersList = document.getElementById('ordersList');
  const orderForm = document.getElementById('orderForm');

  let orders = [
    { id: 1, symbol: 'AAPL', type: 'buy', qty: 50, price: 180.00, status: 'filled', date: '2024-11-15' },
    { id: 2, symbol: 'MSFT', type: 'buy', qty: 75, price: 197.50, status: 'filled', date: '2024-11-14' },
    { id: 3, symbol: 'GOOGL', type: 'sell', qty: 25, price: 250.00, status: 'pending', date: '2024-11-15' }
  ];

  function renderOrders() {
    ordersList.innerHTML = orders.map(order => `
      <div class="order-item">
        <div class="order-details">
          <div class="order-symbol">${order.symbol}</div>
          <div class="order-info">
            ${order.type === 'buy' ? 'Acquisto' : 'Vendita'} • ${order.qty} @ $${order.price.toFixed(2)} • ${order.date}
          </div>
        </div>
        <span class="order-status ${order.status}">
          ${order.status === 'filled' ? 'Eseguito' : order.status === 'pending' ? 'In Sospeso' : 'Annullato'}
        </span>
      </div>
    `).join('');
  }

  renderOrders();

  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const newOrder = {
      id: orders.length + 1,
      symbol: document.getElementById('orderSymbol').value.toUpperCase(),
      type: document.getElementById('orderType').value,
      qty: parseInt(document.getElementById('orderQty').value),
      price: parseFloat(document.getElementById('orderPrice').value),
      status: 'pending',
      date: new Date().toISOString().split('T')[0]
    };

    orders.unshift(newOrder);
    renderOrders();
    orderForm.reset();

    // Show success message
    alert('Ordine creato con successo!');
  });
}

// Initialize all pages on load
document.addEventListener('DOMContentLoaded', () => {
  initMarketsPage();
  initPortfolioPage();
  initOrdersPage();
});
