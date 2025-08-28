async function getWeather() {
    const city = document.getElementById('cityInput').value.trim();
    if (!city) {
        alert('Please enter a city name');
        return;
    }

    try {
        const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
        const data = await response.json();

        if (data.error) {
            document.getElementById('weatherResult').innerHTML = `❌ ${data.error}`;
            return;
        }

        const forecast = data.forecast.forecastday;
        let output = `<h2>📍 Weather in ${data.location.name}</h2>`;

        forecast.forEach(day => {
            output += `
        <div style="margin-bottom: 10px;">
          <h4>📅 ${day.date}</h4>
          <h5>🌤️ ${day.day.condition.text}</h5>
          <h5>🌡️ ${day.day.avgtemp_c}°C (Min: ${day.day.mintemp_c}°C, Max: ${day.day.maxtemp_c}°C)</h5>
        </div>
      `;
        });

        document.getElementById('weatherResult').innerHTML = output;
    } catch (error) {
        document.getElementById('weatherResult').innerHTML = `❌ Failed to get weather data`;
    }
}
