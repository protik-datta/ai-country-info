const weatherData = document.querySelector(".weatherData");

async function getWeather(countryName) {
  try {
    if (!countryName) return null; 

    const API = `https://api.openweathermap.org/data/2.5/weather?q=${countryName}&units=metric&appid=21534b422f0b8cc81267af4c08271043`;
    const res = await fetch(API);

    if (!res.ok) return null; 

    const data = await res.json();
    return data;
  } catch (error) {
    return null;
  }
}


function showWeatherData(country) {
  if (!country) {
    weatherData.innerHTML = `
      <div class="temp">Weather Not Available</div>
    `;
    return;
  }

  // API থেকে আসা data display
  weatherData.innerHTML = `
    <div class="temp">${parseFloat(country.main.temp)}°C</div>
    <div class="small">
      ${country.weather[0].main} · Feels like ${parseFloat(country.main.feels_like)}°C
    </div>
    <div class="small">
      Humidity ${country.main.humidity}% · Wind ${parseFloat(country.wind.speed)} km/h
    </div>
  `;
}
