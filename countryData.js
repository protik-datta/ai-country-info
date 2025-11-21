const search = document.querySelector(".searchInput");
const searchBtn = document.querySelector(".searchBtn");

const headerCard = document.querySelector(".header-card");
const infoGrid = document.querySelector(".info-grid");
const cards = document.querySelector(".cards");
const summary = document.querySelector(".summary");

async function getCountry() {
  try {
    let countryInput = search.value.trim().toLowerCase();

    if (!countryInput) {
      alert("Input field cannot be empty");
      return;
    }

    countryInput = countryInput.replace(/\./g, "");

    const API = `https://restcountries.com/v3.1/name/${countryInput}`;
    const res = await fetch(API);

    if (!res.ok) throw new Error("Country Not Found");

    const data = await res.json();

    const countryExact = data.find(
      (c) =>
        c.name.common.toLowerCase() === countryInput ||
        c.name.official.toLowerCase() === countryInput ||
        c.altSpellings?.some((spell) => spell.toLowerCase() === countryInput)
    );

    if (!countryExact) {
      alert("Country not found");
      return null;
    }

    search.value = "";
    return countryExact;
  } catch (error) {
    alert(error);
    search.value = "";
    return null;
  }
}

function showCountry(country) {
  if (!country) return;

  headerCard.innerHTML = `
    <div class="flag">
      <img src="${country.flags.png}" alt="${country.name.common} Flag"/>
    </div>
    <div>
      <div class="country-name">
        ${country.name.common} <span class="country-code">(${
    country.cca2
  })</span>
      </div>
      <div class="meta">
        Capital — ${country.capital?.[0]} · Region — ${
    country.region
  } · Population — ${country.population.toLocaleString()}
      </div>
      <div class="chips">
        <div class="chip">Time zone: ${country.timezones[0]}</div>
        <div class="chip">Driving: ${country.car.side}</div>
        <div class="chip">Area: ${country.area.toLocaleString()} km²</div>
      </div>
    </div>
  `;
}

function countryInfo(country) {
  if (!country) return;

  infoGrid.innerHTML = `
    <div class="info-chip">
      <div class="k">Official Name</div>
      <div class="v">${country.name.official}</div>
    </div>
    <div class="info-chip">
      <div class="k">Capital</div>
      <div class="v">${country.capital?.[0]}</div>
    </div>
    <div class="info-chip">
      <div class="k">Languages</div>
      <div class="v">${Object.values(country.languages).join(", ")}</div>
    </div>
    <div class="info-chip">
      <div class="k">Currency</div>
      <div class="v">${Object.values(country.currencies)[0].name} (${
    Object.values(country.currencies)[0].symbol
  })</div>
    </div>
  `;
}

function countryCard(country) {
  if (!country) return;

  const borders = country.borders?.length
    ? country.borders.join(", ")
    : "No Borders Found";

  const dialCode = country.idd
    ? `${country.idd.root}${country.idd.suffixes?.[0] || ""}`
    : "N/A";

  cards.innerHTML = `
    <div class="card">
        <h3>Geography</h3>
      <div class="small-list">
        <div>Coordinates: ${country.latlng?.[0]}° N, ${
    country.latlng?.[1]
  }° E</div>
        <div>Borders: ${borders}</div>
        <div>Map: <a href="${
          country.maps.googleMaps
        }" target="_blank">Open in Maps</a></div>
      </div>
    </div>

    <div class="card">
        <h3>Currency & Codes</h3>
      <div class="small-list">
        <div>ISO Code: ${country.cca3}</div>
        <div>Calling code: ${dialCode}</div>
        <div>Currency symbol: ${
          Object.values(country.currencies)[0].symbol
        }</div>
      </div>
    </div>

    <div class="card">
        <h3>Quick Facts</h3>
      <div class="small-list">
        <div>Population rank: N/A</div>
        <div>Internet TLD: ${country.tld?.[0]}</div>
        <div>Independent: ${country.independent ? "Yes" : "No"}</div>
      </div>
    </div>
    `;
}

function showAISummary(country) {
  if (!country) return;

  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "N/A";
  const capital = country.capital?.[0] || "N/A";
  const region = country.subregion || "N/A";
  const population = country.population.toLocaleString() || "N/A";

  const summaryText = `A short generated summary about ${country.name.common}: ${country.name.common} is a ${region} country known for its population of ${population}, vibrant culture, and notable features. Its capital, ${capital}, is a major cultural and commercial hub. Official language(s): ${languages}.`;

  summary.innerHTML = `
  <h3>AI Summary</h3>
  <p>
    ${summaryText}
  </p>
  `;
}

searchBtn.addEventListener("click", async () => {
  const countryData = await getCountry();
  if (!countryData) return;

  const weather = await getWeather(countryData.name.common);
  const news = await getNews(countryData.cca2.toLowerCase());

  showCountry(countryData);
  countryInfo(countryData);
  countryCard(countryData);
  showAISummary(countryData);
  showWeatherData(weather);
  showNews(news);
});

search.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchBtn.click();
});
