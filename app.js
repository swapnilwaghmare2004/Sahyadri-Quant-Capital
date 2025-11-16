// Sahyadri Quant Capital - Interactive JavaScript

// Market data from the application
const marketData = {
  SPY: { price: 645.05, change: -3.87, changePercent: -0.6, high: 648.92, low: 644.23, volume: 42883043334 },
  AAPL: { price: 227.37, change: 0.87, changePercent: 0.38, high: 228.44, low: 225.12, volume: 41250000 },
  TSLA: { price: 238.59, change: -4.12, changePercent: -1.7, high: 243.84, low: 237.12, volume: 52890000 },
  NIFTY: { price: 25199.6, change: 126.4, changePercent: 0.5, high: 25235.9, low: 25089.3, volume: 1250000000 }
};

const historicalData = [
  { date: "2024-01", value: 100 },
  { date: "2024-02", value: 108.2 },
  { date: "2024-03", value: 112.5 },
  { date: "2024-04", value: 119.8 },
  { date: "2024-05", value: 125.6 },
  { date: "2024-06", value: 132.1 },
  { date: "2024-07", value: 128.4 },
  { date: "2024-08", value: 145.7 }
];

// Global navigation function
function navigateToSection(sectionId) {
  console.log('Navigating to section:', sectionId);
  
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-link');

  // Hide all sections
  sections.forEach(section => {
    section.classList.remove('active');
  });

  // Show target section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add('active');
    console.log('Section activated:', sectionId);
  } else {
    console.error('Section not found:', sectionId);
  }

  // Update active nav link
  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === `#${sectionId}`) {
      link.classList.add('active');
    }
  });

  // Update URL without page refresh
  if (history.pushState) {
    history.pushState({ section: sectionId }, '', `#${sectionId}`);
  }

  // Initialize section-specific functionality
  setTimeout(() => {
    if (sectionId === 'performance') {
      initPerformanceChart();
    } else if (sectionId === 'market-data') {
      initMarketChart();
    }
  }, 100);

  // Scroll to top of page
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Navigation functionality
function initNavigation() {
  console.log('Initializing navigation...');
  
  const navLinks = document.querySelectorAll('.nav-link');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  // Mobile menu toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = hamburger.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });
  }

  // Navigation link clicks
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetId = href.substring(1);
        navigateToSection(targetId);
        
        // Close mobile menu if open
        if (navMenu) {
          navMenu.classList.remove('active');
          const hamburgerIcon = hamburger ? hamburger.querySelector('i') : null;
          if (hamburgerIcon) {
            hamburgerIcon.classList.add('fa-bars');
            hamburgerIcon.classList.remove('fa-times');
          }
        }
      }
    });
  });

  // Handle browser back/forward
  window.addEventListener('popstate', (e) => {
    const section = e.state ? e.state.section : 'home';
    showSection(section);
  });

  // Initialize with home section or hash
  const hash = window.location.hash;
  if (hash && hash.length > 1) {
    const sectionId = hash.substring(1);
    navigateToSection(sectionId);
  } else {
    navigateToSection('home');
  }
  
  console.log('Navigation initialized successfully');
}

// Show specific section (alternative method)
function showSection(sectionId) {
  console.log('Showing section:', sectionId);
  
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-link');

  // Hide all sections
  sections.forEach(section => {
    section.classList.remove('active');
  });

  // Show target section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add('active');
  }

  // Update active nav link
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${sectionId}`) {
      link.classList.add('active');
    }
  });

  // Initialize section-specific functionality
  setTimeout(() => {
    if (sectionId === 'performance') {
      initPerformanceChart();
    } else if (sectionId === 'market-data') {
      initMarketChart();
    }
  }, 100);
}

// Market ticker functionality
function initMarketTicker() {
  console.log('Initializing market ticker...');
  
  function updateTicker() {
    // Update ticker prices with slight variations
    Object.keys(marketData).forEach(symbol => {
      const data = marketData[symbol];
      const priceElement = document.getElementById(`${symbol.toLowerCase()}-price`);
      const changeElement = document.getElementById(`${symbol.toLowerCase()}-change`);
      
      if (priceElement && changeElement) {
        // Add small random variations to simulate live data
        const variation = (Math.random() - 0.5) * 0.1;
        const newPrice = data.price + variation;
        const newChange = data.change + (Math.random() - 0.5) * 0.2;
        const newChangePercent = (newChange / newPrice) * 100;

        // Format price based on symbol
        let formattedPrice;
        if (symbol === 'NIFTY') {
          formattedPrice = newPrice.toLocaleString('en-IN', { 
            minimumFractionDigits: 1, 
            maximumFractionDigits: 1 
          });
        } else {
          formattedPrice = '$' + newPrice.toFixed(2);
        }

        priceElement.textContent = formattedPrice;
        
        const changeClass = newChange >= 0 ? 'positive' : 'negative';
        const changeSign = newChange >= 0 ? '+' : '';
        changeElement.textContent = `${changeSign}${newChange.toFixed(2)} (${changeSign}${newChangePercent.toFixed(2)}%)`;
        changeElement.className = `ticker-change ${changeClass}`;

        // Update detailed market data if visible
        const detailPriceElement = document.getElementById(`${symbol.toLowerCase()}-detail-price`);
        const detailChangeElement = document.getElementById(`${symbol.toLowerCase()}-detail-change`);
        
        if (detailPriceElement && detailChangeElement) {
          detailPriceElement.textContent = formattedPrice;
          detailChangeElement.textContent = `${changeSign}${newChange.toFixed(2)} (${changeSign}${newChangePercent.toFixed(2)}%)`;
          detailChangeElement.className = `market-change ${changeClass}`;
        }
      }
    });
  }

  // Initial update
  updateTicker();
  
  // Update ticker every 3 seconds
  setInterval(updateTicker, 3000);
  console.log('Market ticker initialized');
}

// Performance chart initialization
function initPerformanceChart() {
  const ctx = document.getElementById('performanceChart');
  if (!ctx) {
    console.warn('Performance chart canvas not found');
    return;
  }

  // Destroy existing chart if it exists
  const existingChart = Chart.getChart(ctx);
  if (existingChart) {
    existingChart.destroy();
  }

  console.log('Initializing performance chart...');

  const chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: historicalData.map(d => {
        const date = new Date(d.date + '-01');
        return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      }),
      datasets: [
        {
          label: 'Sahyadri Quant Portfolio',
          data: historicalData.map(d => d.value),
          borderColor: '#00D4FF',
          backgroundColor: 'rgba(0, 212, 255, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#00D4FF',
          pointBorderColor: '#00D4FF',
          pointRadius: 6,
          pointHoverRadius: 8
        },
        {
          label: 'NIFTY 50 Benchmark',
          data: [100, 104.2, 106.8, 108.5, 111.2, 109.8, 107.5, 115.3],
          borderColor: '#FF6B35',
          backgroundColor: 'rgba(255, 107, 53, 0.1)',
          borderWidth: 2,
          fill: false,
          tension: 0.4,
          pointBackgroundColor: '#FF6B35',
          pointBorderColor: '#FF6B35',
          pointRadius: 4,
          pointHoverRadius: 6
        },
        {
          label: 'S&P 500 Benchmark',
          data: [100, 103.8, 105.2, 107.9, 109.4, 108.1, 106.7, 112.8],
          borderColor: '#00FF88',
          backgroundColor: 'rgba(0, 255, 136, 0.1)',
          borderWidth: 2,
          fill: false,
          tension: 0.4,
          pointBackgroundColor: '#00FF88',
          pointBorderColor: '#00FF88',
          pointRadius: 4,
          pointHoverRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: '#B8BCC8',
            font: {
              family: 'Inter, sans-serif',
              size: 12
            },
            usePointStyle: true,
            padding: 20
          }
        },
        tooltip: {
          backgroundColor: '#1A1B1E',
          titleColor: '#00D4FF',
          bodyColor: '#FFFFFF',
          borderColor: '#00D4FF',
          borderWidth: 1,
          cornerRadius: 8,
          displayColors: true
        }
      },
      scales: {
        x: {
          grid: {
            color: 'rgba(0, 212, 255, 0.1)',
            drawBorder: false
          },
          ticks: {
            color: '#B8BCC8',
            font: {
              family: 'Inter, sans-serif',
              size: 11
            }
          }
        },
        y: {
          grid: {
            color: 'rgba(0, 212, 255, 0.1)',
            drawBorder: false
          },
          ticks: {
            color: '#B8BCC8',
            font: {
              family: 'Inter, sans-serif',
              size: 11
            },
            callback: function(value) {
              return value.toFixed(0);
            }
          }
        }
      },
      interaction: {
        intersect: false,
        mode: 'index'
      },
      elements: {
        point: {
          hoverBorderWidth: 3
        }
      }
    }
  });
  
  console.log('Performance chart initialized');
}

// Market data chart initialization
function initMarketChart() {
  const ctx = document.getElementById('marketChart');
  if (!ctx) {
    console.warn('Market chart canvas not found');
    return;
  }

  // Destroy existing chart if it exists
  const existingChart = Chart.getChart(ctx);
  if (existingChart) {
    existingChart.destroy();
  }

  console.log('Initializing market chart...');

  // Generate sample intraday data for visualization
  const timeLabels = [];
  const spyData = [];
  const aaplData = [];
  const tslaData = [];

  // Generate hourly data for the trading day
  for (let i = 0; i < 24; i++) {
    const hour = i.toString().padStart(2, '0');
    timeLabels.push(`${hour}:00`);
    
    // Generate realistic price movements
    spyData.push(marketData.SPY.price + (Math.random() - 0.5) * 5);
    aaplData.push(marketData.AAPL.price + (Math.random() - 0.5) * 8);
    tslaData.push(marketData.TSLA.price + (Math.random() - 0.5) * 12);
  }

  const chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: timeLabels,
      datasets: [
        {
          label: 'SPY',
          data: spyData,
          borderColor: '#00D4FF',
          backgroundColor: 'rgba(0, 212, 255, 0.1)',
          borderWidth: 2,
          fill: false,
          tension: 0.3,
          pointRadius: 0,
          pointHoverRadius: 5
        },
        {
          label: 'AAPL',
          data: aaplData,
          borderColor: '#00FF88',
          backgroundColor: 'rgba(0, 255, 136, 0.1)',
          borderWidth: 2,
          fill: false,
          tension: 0.3,
          pointRadius: 0,
          pointHoverRadius: 5
        },
        {
          label: 'TSLA',
          data: tslaData,
          borderColor: '#FF6B35',
          backgroundColor: 'rgba(255, 107, 53, 0.1)',
          borderWidth: 2,
          fill: false,
          tension: 0.3,
          pointRadius: 0,
          pointHoverRadius: 5
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: '#B8BCC8',
            font: {
              family: 'Inter, sans-serif',
              size: 12
            },
            usePointStyle: true,
            padding: 20
          }
        },
        tooltip: {
          backgroundColor: '#1A1B1E',
          titleColor: '#00D4FF',
          bodyColor: '#FFFFFF',
          borderColor: '#00D4FF',
          borderWidth: 1,
          cornerRadius: 8,
          displayColors: true,
          callbacks: {
            label: function(context) {
              return `${context.dataset.label}: $${context.parsed.y.toFixed(2)}`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            color: 'rgba(0, 212, 255, 0.1)',
            drawBorder: false
          },
          ticks: {
            color: '#B8BCC8',
            font: {
              family: 'Inter, sans-serif',
              size: 11
            },
            maxTicksLimit: 12
          }
        },
        y: {
          grid: {
            color: 'rgba(0, 212, 255, 0.1)',
            drawBorder: false
          },
          ticks: {
            color: '#B8BCC8',
            font: {
              family: 'Inter, sans-serif',
              size: 11
            },
            callback: function(value) {
              return '$' + value.toFixed(2);
            }
          }
        }
      },
      interaction: {
        intersect: false,
        mode: 'index'
      },
      animation: {
        duration: 1000,
        easing: 'easeInOutQuart'
      }
    }
  });

  // Animate chart data updates
  function updateMarketChart() {
    if (chart.data && chart.data.datasets) {
      chart.data.datasets.forEach((dataset, index) => {
        dataset.data = dataset.data.map(value => {
          const baseValue = index === 0 ? marketData.SPY.price : 
                           index === 1 ? marketData.AAPL.price : 
                           marketData.TSLA.price;
          return baseValue + (Math.random() - 0.5) * (index === 2 ? 12 : index === 1 ? 8 : 5);
        });
      });
      chart.update('none');
    }
  }

  // Update chart every 5 seconds
  setInterval(updateMarketChart, 5000);
  console.log('Market chart initialized');
}

// Form handling
function initForms() {
  console.log('Initializing forms...');
  
  // Contact form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactForm);
  }

  // Login form
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLoginForm);
  }
}

function handleContactForm(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  const name = formData.get('name');
  const email = formData.get('email');
  const company = formData.get('company');
  const message = formData.get('message');

  // Basic validation
  if (!name || !email || !message) {
    alert('Please fill in all required fields.');
    return;
  }

  // Simulate form submission
  const submitButton = e.target.querySelector('button[type="submit"]');
  const originalText = submitButton.textContent;
  
  submitButton.textContent = 'Sending...';
  submitButton.disabled = true;

  setTimeout(() => {
    alert(`Thank you ${name}! Your message has been received. We'll get back to you within 24 hours.`);
    e.target.reset();
    submitButton.textContent = originalText;
    submitButton.disabled = false;
  }, 1500);
}

function handleLoginForm(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  const username = formData.get('username');
  const password = formData.get('password');

  if (!username || !password) {
    alert('Please enter both username and password.');
    return;
  }

  const submitButton = e.target.querySelector('button[type="submit"]');
  const originalText = submitButton.textContent;
  
  submitButton.textContent = 'Logging in...';
  submitButton.disabled = true;

  setTimeout(() => {
    alert('Login functionality coming soon! This is a demo of the investor portal interface.');
    submitButton.textContent = originalText;
    submitButton.disabled = false;
  }, 1500);
}

// Market data simulation for more realistic updates
function initAdvancedMarketSimulation() {
  const symbols = ['SPY', 'AAPL', 'TSLA', 'NIFTY'];
  
  function simulateMarketMovement() {
    symbols.forEach(symbol => {
      const data = marketData[symbol];
      
      // Simulate realistic price movement with volatility
      const volatility = symbol === 'TSLA' ? 0.02 : symbol === 'NIFTY' ? 0.008 : 0.012;
      const randomWalk = (Math.random() - 0.5) * 2 * volatility;
      
      // Update the base price with some bounds
      const newPrice = Math.max(data.price * (1 + randomWalk), data.price * 0.95);
      const priceChange = newPrice - data.price;
      const percentChange = (priceChange / data.price) * 100;
      
      // Update market data
      marketData[symbol].price = Math.min(newPrice, data.price * 1.05);
      marketData[symbol].change = priceChange;
      marketData[symbol].changePercent = percentChange;
      
      // Update volume with some randomness
      marketData[symbol].volume = Math.floor(data.volume * (0.8 + Math.random() * 0.4));
    });
  }
  
  // Run market simulation every 2 seconds
  setInterval(simulateMarketMovement, 2000);
  console.log('Market simulation initialized');
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 Sahyadri Quant Capital - Website Initialized');
  
  try {
    // Initialize all components
    initNavigation();
    initMarketTicker();
    initForms();
    initAdvancedMarketSimulation();
    
    // Add loading completion class
    document.body.classList.add('loaded');
    
    console.log('✅ All systems operational - Ready for quantitative trading!');
  } catch (error) {
    console.error('❌ Initialization error:', error);
  }
});

// Make navigation function globally available
window.navigateToSection = navigateToSection;

// Error handling
window.addEventListener('error', (e) => {
  console.error('Application error:', e.error);
});

// Performance monitoring
if ('performance' in window && 'mark' in window.performance) {
  window.performance.mark('app-initialized');
}