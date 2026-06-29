const themeToggle = document.getElementById('themeToggle');
const timeValue = document.getElementById('timeValue');
const stepsValue = document.getElementById('stepsValue');
const heartRateValue = document.getElementById('heartRateValue');
const batteryBar = document.getElementById('batteryBar');
const batteryValue = document.getElementById('batteryValue');
const weatherValue = document.getElementById('weatherValue');
const distanceValue = document.getElementById('distanceValue');
const focusValue = document.getElementById('focusValue');
const pulseSummary = document.getElementById('pulseSummary');
const hydrationValue = document.getElementById('hydrationValue');
const airValue = document.getElementById('airValue');

const state = {
  steps: 8421,
  heartRate: 78,
  battery: 84,
  temperature: 22,
  distance: 5.2,
  hydration: 67,
};

function updateClock() {
  const now = new Date();
  timeValue.textContent = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function updateMetrics() {
  stepsValue.textContent = state.steps.toLocaleString();
  heartRateValue.textContent = `${state.heartRate} bpm`;
  batteryBar.style.width = `${state.battery}%`;
  batteryValue.textContent = `${state.battery}%`;
  weatherValue.textContent = `${state.temperature}°C`;
  distanceValue.textContent = `${state.distance.toFixed(1)} km`;
  focusValue.textContent = state.heartRate < 80 ? 'Calm' : 'Alert';
  pulseSummary.textContent = state.heartRate < 80 ? 'Steady' : 'Elevated';
  hydrationValue.textContent = `${state.hydration}%`;
  airValue.textContent = state.temperature > 24 ? 'Fair' : 'Good';
}

function tick() {
  state.steps += 1;
  state.heartRate = Math.max(70, Math.min(92, state.heartRate + (Math.random() > 0.5 ? 1 : -1)));
  state.battery = Math.max(12, state.battery - 0.04);
  state.temperature = Math.max(18, Math.min(28, state.temperature + (Math.random() > 0.5 ? 0.2 : -0.2)));
  state.distance += 0.002;
  state.hydration = Math.max(45, state.hydration - 0.08);

  updateClock();
  updateMetrics();
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
});

updateClock();
updateMetrics();
setInterval(tick, 1000);
