# Weather App

A dark-mode weather application that fetches live data from the OpenWeatherMap API.

## Project Structure

```
weather-app/
├── index.html   # App shell — search bar, weather card, loader
├── styles.css   # Dark-mode styles (GitHub-inspired palette)
├── app.js       # API calls, DOM rendering, event wiring
├── Dockerfile   # nginx:alpine container, serves on port 8080
└── CLAUDE.md    # This file
```

## Tech Stack

| Layer      | Choice                     |
|------------|----------------------------|
| Frontend   | Vanilla HTML / CSS / JS    |
| Data       | OpenWeatherMap Current Weather API (`/data/2.5/weather`) |
| Serving    | nginx:alpine (Docker)      |

## Key Design Decisions

- **No build step** — plain HTML/CSS/JS for zero dependencies.
- **Units** — temperatures returned in Celsius (`units=metric`); wind speed converted from m/s to km/h in `app.js`.
- **Icons** — official OWM icon CDN (`openweathermap.org/img/wn/<icon>@2x.png`).
- **Default city** — London is loaded on startup; any city can be searched by name.
- **Port 8080** — nginx default.conf is patched in the Dockerfile to listen on 8080 instead of 80.

## API Key

The OpenWeatherMap API key is stored directly in `app.js` as `API_KEY`.
For production use, consider injecting it via an environment variable or a backend proxy to avoid exposing it in client-side code.

## Running Locally

### Without Docker (open in browser directly)
```
# Just open index.html in any browser — no server needed for local testing
```

### With Docker
```bash
# Build the image
docker build -t weather-app .

# Run the container
docker run -p 8080:8080 weather-app

# Open in browser
http://localhost:8080
```

## Displayed Weather Data

| Field       | Source field              |
|-------------|---------------------------|
| Temperature | `main.temp` (°C)          |
| Feels like  | `main.feels_like` (°C)    |
| Condition   | `weather[0].description`  |
| Icon        | `weather[0].icon`         |
| Humidity    | `main.humidity` (%)       |
| Wind speed  | `wind.speed` × 3.6 (km/h) |
| Visibility  | `visibility` / 1000 (km)  |
| Pressure    | `main.pressure` (hPa)     |
