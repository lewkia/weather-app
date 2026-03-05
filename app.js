'use strict';

const API_KEY = '651f5091307fc7e31d280b05499a8482';
const API_BASE = 'https://api.openweathermap.org/data/2.5/weather';

// DOM refs
const cityInput   = document.getElementById('city-input');
const searchBtn   = document.getElementById('search-btn');
const weatherCard = document.getElementById('weather-card');
const errorMsg    = document.getElementById('error-msg');
const loader      = document.getElementById('loader');

// Weather data fields
const cityNameEl   = document.getElementById('city-name');
const countryBadge = document.getElementById('country-badge');
const dateEl       = document.getElementById('weather-date');
const weatherIcon  = document.getElementById('weather-icon');
const temperatureEl = document.getElementById('temperature');
const feelsLikeEl  = document.getElementById('feels-like');
const conditionEl  = document.getElementById('condition');
const humidityEl   = document.getElementById('humidity');
const windSpeedEl  = document.getElementById('wind-speed');
const visibilityEl = document.getElementById('visibility');
const pressureEl   = document.getElementById('pressure');

// ── Helpers ──────────────────────────────────────────────────────────────────

function show(el)  { el.classList.remove('hidden'); }
function hide(el)  { el.classList.add('hidden'); }

function formatDate(unixTs, timezoneOffsetSec) {
  const localMs = (unixTs + timezoneOffsetSec) * 1000;
  const d = new Date(localMs);
  return d.toUTCString().replace(' GMT', '').replace(/:\d\d /, ' ');
}

function showError(msg) {
  hide(loader);
  hide(weatherCard);
  errorMsg.textContent = msg;
  show(errorMsg);
}

function clearError() {
  hide(errorMsg);
  errorMsg.textContent = '';
}

// Map OWM icon code to a descriptive alt text
function iconAltText(iconCode) {
  const map = {
    '01': 'Clear sky',
    '02': 'Few clouds',
    '03': 'Scattered clouds',
    '04': 'Broken clouds',
    '09': 'Shower rain',
    '10': 'Rain',
    '11': 'Thunderstorm',
    '13': 'Snow',
    '50': 'Mist',
  };
  return map[iconCode.slice(0, 2)] || 'Weather condition';
}

// ── Main fetch ────────────────────────────────────────────────────────────────

async function fetchWeather(city) {
  clearError();
  hide(weatherCard);
  show(loader);

  const url = `${API_BASE}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

  let data;
  try {
    const res = await fetch(url);
    data = await res.json();

    if (!res.ok) {
      const reason = data.message
        ? data.message.charAt(0).toUpperCase() + data.message.slice(1)
        : `Error ${res.status}`;
      showError(reason);
      return;
    }
  } catch {
    showError('Network error — please check your connection.');
    return;
  }

  hide(loader);
  renderWeather(data);
}

// ── Render ────────────────────────────────────────────────────────────────────

function renderWeather(d) {
  const { name, sys, timezone, dt, main, weather, wind, visibility } = d;

  cityNameEl.textContent   = name;
  countryBadge.textContent = sys.country;
  dateEl.textContent       = formatDate(dt, timezone);

  // Icon
  const iconCode = weather[0].icon;
  weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  weatherIcon.alt = iconAltText(iconCode);

  // Temperature
  temperatureEl.textContent = `${Math.round(main.temp)}°C`;
  feelsLikeEl.textContent   = `Feels like ${Math.round(main.feels_like)}°C`;

  // Condition
  conditionEl.textContent = weather[0].description;

  // Details
  humidityEl.textContent   = `${main.humidity}%`;
  windSpeedEl.textContent  = `${(wind.speed * 3.6).toFixed(1)} km/h`;
  visibilityEl.textContent = visibility != null
    ? `${(visibility / 1000).toFixed(1)} km`
    : 'N/A';
  pressureEl.textContent   = `${main.pressure} hPa`;

  show(weatherCard);
}

// ── Event listeners ───────────────────────────────────────────────────────────

searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (!city) return;
  fetchWeather(city);
});

cityInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const city = cityInput.value.trim();
    if (!city) return;
    fetchWeather(city);
  }
});

// Load a default city on startup
fetchWeather('London');
