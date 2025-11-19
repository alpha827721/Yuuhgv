// Simple Chart Implementation
class SimpleChart {
  constructor(canvasId, type = 'line') {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.type = type;
    this.data = [];
    this.labels = [];

    // Set canvas size
    this.canvas.width = this.canvas.offsetWidth;
    this.canvas.height = this.canvas.offsetHeight;

    // Draw default data
    this.setData([100, 120, 115, 140, 135, 160, 155, 170, 165, 180, 190, 195]);
    this.draw();
  }

  setData(data) {
    this.data = data;
    this.labels = Array.from({length: data.length}, (_, i) => `${i}:00`);
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    if (this.type === 'line') {
      this.drawLineChart();
    } else if (this.type === 'candlestick') {
      this.drawCandlestick();
    }
  }

  drawLineChart() {
    const padding = 40;
    const width = this.canvas.width - padding * 2;
    const height = this.canvas.height - padding * 2;

    const minValue = Math.min(...this.data);
    const maxValue = Math.max(...this.data);
    const range = maxValue - minValue || 1;

    const ctx = this.ctx;
    ctx.strokeStyle = '#0066ff';
    ctx.lineWidth = 2;
    ctx.beginPath();

    this.data.forEach((value, index) => {
      const x = padding + (width / (this.data.length - 1)) * index;
      const y = this.canvas.height - padding - ((value - minValue) / range) * height;

      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.stroke();

    // Draw fill
    ctx.lineTo(this.canvas.width - padding, this.canvas.height - padding);
    ctx.lineTo(padding, this.canvas.height - padding);
    ctx.closePath();
    ctx.fillStyle = 'rgba(0, 102, 255, 0.1)';
    ctx.fill();

    // Draw grid lines
    ctx.strokeStyle = '#e5e5e0';
    ctx.lineWidth = 1;

    for (let i = 0; i < 5; i++) {
      const y = padding + (height / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(this.canvas.width - padding, y);
      ctx.stroke();
    }
  }

  drawCandlestick() {
    const padding = 40;
    const width = this.canvas.width - padding * 2;
    const height = this.canvas.height - padding * 2;

    const candleWidth = width / (this.data.length * 1.5);

    this.data.forEach((value, index) => {
      const x = padding + (width / this.data.length) * (index + 0.5);
      const y = this.canvas.height - padding - (value / 200) * height;

      this.ctx.fillStyle = '#00a854';
      this.ctx.fillRect(x - candleWidth / 2, y, candleWidth, 20);
    });
  }
}

// Initialize chart when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const chart = new SimpleChart('portfolioChart', 'line');

  // Time period buttons
  document.querySelectorAll('.time-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const period = btn.dataset.period;
      let newData = [];

      switch(period) {
        case '1D':
          newData = [100, 120, 115, 140, 135, 160, 155, 170, 165, 180, 190, 195];
          break;
        case '1W':
          newData = [100, 110, 105, 125, 130, 140, 135, 150];
          break;
        case '1M':
          newData = [100, 110, 105, 120, 130, 125, 140, 145];
          break;
        case '3M':
          newData = [100, 115, 110, 130, 140, 135, 150, 160];
          break;
        case '1Y':
          newData = [100, 120, 110, 140, 160, 140, 170, 180];
          break;
      }

      chart.setData(newData);
      chart.draw();
    });
  });
});
