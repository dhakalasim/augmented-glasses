const themeToggle = document.getElementById('themeToggle');
const timeValue = document.getElementById('timeValue');
const dateValue = document.getElementById('dateValue');
const stepsValue = document.getElementById('stepsValue');
const heartRateValue = document.getElementById('heartRateValue');
const batteryBar = document.getElementById('batteryBar');
const batteryValue = document.getElementById('batteryValue');
const weatherValue = document.getElementById('weatherValue');
const weatherSummary = document.getElementById('weatherSummary');
const weatherChip = document.getElementById('weatherChip');
const focusValue = document.getElementById('focusValue');
const musicTitle = document.getElementById('musicTitle');
const musicMeta = document.getElementById('musicMeta');
const callValue = document.getElementById('callValue');
const textValue = document.getElementById('textValue');
const textSender = document.getElementById('textSender');
const calendarTitle = document.getElementById('calendarTitle');
const calendarTime = document.getElementById('calendarTime');

const state = {
  steps: 8421,
  heartRate: 78,
  battery: 84,
  temperature: 24,
  focus: 'Calm',
};

const songs = [
  { title: 'Midnight Drive', meta: 'The Weeknd • 1:42' },
  { title: 'Neon Skyline', meta: 'Luna Keys • 3:08' },
  { title: 'Afterglow', meta: 'Mira Lane • 2:19' },
];

const calls = ['Mom', 'Ava', 'Jordan'];
const texts = [
  { message: 'See you at 6', sender: 'From Maya' },
  { message: 'Ready for lunch?', sender: 'From Theo' },
  { message: 'Flight delayed', sender: 'From Nina' },
];

const calendarEvents = [
  { title: 'Design review', time: '3:00 PM • Room 2' },
  { title: 'Coffee with Sam', time: '4:30 PM • Rooftop' },
  { title: 'Gym session', time: '7:15 PM • West Studio' },
];

let songIndex = 0;
let callIndex = 0;
let textIndex = 0;
let calendarIndex = 0;

function updateClock() {
  const now = new Date();
  timeValue.textContent = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  dateValue.textContent = now.toLocaleDateString([], {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function updateMetrics() {
  stepsValue.textContent = state.steps.toLocaleString();
  heartRateValue.textContent = `${state.heartRate} bpm`;
  batteryBar.style.width = `${state.battery}%`;
  batteryValue.textContent = `${Math.round(state.battery)}%`;
  weatherValue.textContent = `${state.temperature}°`;
  weatherSummary.textContent = state.temperature > 24 ? 'Sunny' : 'Clear';
  weatherChip.textContent = state.temperature > 24 ? 'Clear skies' : 'Cool breeze';
  focusValue.textContent = state.heartRate < 80 ? 'Calm' : 'Focused';
}

function rotateCompanionWidgets() {
  const song = songs[songIndex];
  musicTitle.textContent = song.title;
  musicMeta.textContent = song.meta;

  const call = calls[callIndex];
  callValue.textContent = call;

  const text = texts[textIndex];
  textValue.textContent = text.message;
  textSender.textContent = text.sender;

  const event = calendarEvents[calendarIndex];
  calendarTitle.textContent = event.title;
  calendarTime.textContent = event.time;

  songIndex = (songIndex + 1) % songs.length;
  callIndex = (callIndex + 1) % calls.length;
  textIndex = (textIndex + 1) % texts.length;
  calendarIndex = (calendarIndex + 1) % calendarEvents.length;
}

function tick() {
  state.steps += 1;
  state.heartRate = Math.max(70, Math.min(92, state.heartRate + (Math.random() > 0.5 ? 1 : -1)));
  state.battery = Math.max(12, state.battery - 0.04);
  state.temperature = Math.max(18, Math.min(28, state.temperature + (Math.random() > 0.5 ? 0.2 : -0.2)));

  updateClock();
  updateMetrics();
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
});

updateClock();
updateMetrics();
rotateCompanionWidgets();
setInterval(tick, 1000);
setInterval(rotateCompanionWidgets, 4000);
