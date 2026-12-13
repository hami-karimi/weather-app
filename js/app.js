const cities = [
  {
    name: "قم",
    latitude: 34.64,
    longitude: 50.88,
    temperature: null,
    description: "",
    icon: "",
    min: null,
    max: null,
    forecast: [],
  },
  {
    name: "تهران",
    latitude: 35.69,
    longitude: 51.39,
    temperature: null,
    description: "",
    icon: "",
    min: null,
    max: null,
    forecast: [],
  },
  {
    name: "شیراز",
    latitude: 29.59,
    longitude: 52.58,
    temperature: null,
    description: "",
    icon: "",
    min: null,
    max: null,
    forecast: [],
  },
];

function buildUrl(city) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&forecast_days=7&timezone=auto`;
  console.log(url);
  return url;
}
async function getWeather(city) {
  const url = buildUrl(city);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("ریدم تو ج.ا این کار نکرد");
  }
  const data = await response.json();
  const todayWeather = data.current.temperature_2m;
  city.temperature = todayWeather;
  const todayWeatherTemp = data.current.weather_code;
  const todayWeatherTempInfo = weatherCodeMap[todayWeatherTemp];
  const todayWeatherTempInfos = weatherTypes[todayWeatherTempInfo];
  city.description = todayWeatherTempInfos.description;
  city.icon = todayWeatherTempInfos.icon;
  const todayMaxTemp = data.daily.temperature_2m_max[0];
  city.max = todayMaxTemp;
  const todayMinTemp = data.daily.temperature_2m_min[0];
  city.min = todayMinTemp;
  const forecast = [];
  for (let i = 1; i < data.daily.time.length; i++) {
    const date = new Date(data.daily.time[i] + "T12:00:00");
    const day = date.toLocaleDateString("fa-IR", { weekday: "long" });
    const code = data.daily.weather_code[i];
    const min = data.daily.temperature_2m_min[i];
    const max = data.daily.temperature_2m_max[i];
    const weatherType = weatherCodeMap[code];
    const weatherInfo = weatherTypes[weatherType];
    const forecastDay = {
      day: day,
      icon: weatherInfo.icon,
      min: min,
      max: max,
    };
    forecast.push(forecastDay);
  }
  city.forecast = forecast;
  console.log(data);
}
const weatherTypes = {
  clear: {
    description: "آسمان صاف",
    icon: "./assets/Sun.svg",
  },
  mostlyClear: {
    description: "عمدتاً صاف",
    icon: "./assets/Sun-cloud.svg",
  },
  partlyCloudy: {
    description: "نیمه‌ابری",
    icon: "./assets/Sun-cloud-hailstone.svg",
  },
  cloudy: {
    description: "کاملاً ابری",
    icon: "./assets/Cloud.svg",
  },
  fog: {
    description: "مه‌آلود",
    icon: "./assets/Cloud-little-rain.svg",
  },
  drizzle: {
    description: "باران نم‌نم",
    icon: "./assets/Cloud-little-rain.svg",
  },
  rain: {
    description: "بارانی",
    icon: "./assets/Sun-cloud-mid-rain.svg",
  },
  snow: {
    description: "برفی",
    icon: "./assets/Cloud-snow.svg",
  },
  rainShowers: {
    description: "رگبار باران",
    icon: "./assets/Big-rain-drops.svg",
  },
  snowShowers: {
    description: "رگبار برف",
    icon: "./assets/Big-snow.svg",
  },
  thunderstorm: {
    description: "رعدوبرق",
    icon: "./assets/Cloud-3-zap.svg",
  },
};
const weatherCodeMap = {
  0: "clear",
  1: "mostlyClear",
  2: "partlyCloudy",
  3: "cloudy",
  45: "fog",
  48: "fog",
  51: "drizzle",
  53: "drizzle",
  55: "drizzle",
  56: "drizzle",
  57: "drizzle",
  61: "rain",
  63: "rain",
  65: "rain",
  66: "rain",
  67: "rain",
  71: "snow",
  73: "snow",
  75: "snow",
  77: "snow",
  80: "rainShowers",
  81: "rainShowers",
  82: "rainShowers",
  85: "snowShowers",
  86: "snowShowers",
  95: "thunderstorm",
  96: "thunderstorm",
  99: "thunderstorm",
};
// getWeather(cities[0]);
function renderCurrent(weatherData) {
  document.querySelector("#temperature").textContent =
    `${weatherData.temperature.toLocaleString("fa-IR")}°`;
  document.querySelector("#description").textContent = weatherData.description;
  document.querySelector("#min-temperature").textContent =
    `${weatherData.min.toLocaleString("fa-IR")}°`;
  document.querySelector("#max-temperature").textContent =
    `${weatherData.max.toLocaleString("fa-IR")}°`;
  document.querySelector(".header__city").value = weatherData.name;
  document.querySelector(".today-weather__icon").src = weatherData.icon;
}

async function loadCityWeather(city) {
  try {
    await getWeather(city);
    renderCurrent(city);
    renderForecast(city);
  } catch {
    console.log("بگایی شد ");
  }
}
loadCityWeather(cities[0]);
const weeklyForecast = document.querySelector(".weekly-forecast__list");

let selectedCity = cities[0];

function renderForecast(cityData) {
  weeklyForecast.textContent = "";
  for (const dayForecast of cityData.forecast) {
    const forecastItem = document.createElement("li");
    forecastItem.classList.add("weekly-forecast__item");
    const forecastDay = document.createElement("p");
    forecastDay.classList.add("weekly-forecast__day");
    forecastDay.textContent = dayForecast.day;
    const forecastIcon = document.createElement("img");
    forecastIcon.classList.add("weekly-forecast__icon");
    forecastIcon.src = dayForecast.icon;
    forecastIcon.alt = "ابر بارانی";
    const forecastTemp = document.createElement("div");
    forecastTemp.classList.add("weekly-forecast__temperatures");
    const forecastMaxTemp = document.createElement("div");
    forecastMaxTemp.classList.add("weekly-forecast__max");
    const tempMaxNumber = document.createElement("span");
    tempMaxNumber.textContent = `${dayForecast.max.toLocaleString("fa-IR")}°`;
    const tempMaxText = document.createElement("span");
    tempMaxText.textContent = "حداکثر";
    const forecastMinTemp = document.createElement("div");
    forecastMinTemp.classList.add("weekly-forecast__min");
    const tempMinNumber = document.createElement("span");
    tempMinNumber.textContent = `${dayForecast.min.toLocaleString("fa-IR")}°`;
    const tempMinText = document.createElement("span");
    tempMinText.textContent = "حداقل";

    forecastMaxTemp.appendChild(tempMaxNumber);
    forecastMaxTemp.appendChild(tempMaxText);
    forecastMinTemp.appendChild(tempMinNumber);
    forecastMinTemp.appendChild(tempMinText);
    forecastTemp.appendChild(forecastMaxTemp);
    forecastTemp.appendChild(forecastMinTemp);
    forecastItem.appendChild(forecastDay);
    forecastItem.appendChild(forecastIcon);
    forecastItem.appendChild(forecastTemp);

    weeklyForecast.appendChild(forecastItem);
  }
}
// renderForecast(selectedCity);

const citiesSection = document.createElement("div");
citiesSection.classList.add("header__search");
const searchBar = document.querySelector(".header__location");
searchBar.appendChild(citiesSection);

for (const city of cities) {
  const cityButton = document.createElement("button");
  cityButton.classList.add("header__button");
  const locIcon = document.createElement("img");
  locIcon.src = "./assets/Vector.svg";
  locIcon.classList.add("header-search__icon");
  cityButton.appendChild(locIcon);
  cityButton.appendChild(document.createTextNode(city.name));
  citiesSection.appendChild(cityButton);
  cityButton.addEventListener("click", function () {
    selectedCity = city;
    renderCurrent(selectedCity);
    renderForecast(selectedCity);
    citiesSection.classList.remove("header__search--open");
  });
}
const searchInput = document.querySelector(".header__city");
searchInput.addEventListener("click", function () {
  citiesSection.classList.toggle("header__search--open");
});
document.addEventListener("click", function (event) {
  const isInside = searchBar.contains(event.target);
  if (!isInside) {
    citiesSection.classList.remove("header__search--open");
  }
});
searchInput.addEventListener("input", function () {
  citiesSection.classList.add("header__search--open");

  citiesSection.textContent = "";
  const userText = searchInput.value;

  const filteredCities = cities.filter(function (city) {
    return city.name.includes(userText);
  });

  for (const fcity of filteredCities) {
    const cityButton = document.createElement("button");
    cityButton.classList.add("header__button");
    const locIcon = document.createElement("img");
    locIcon.src = "./assets/Vector.svg";
    locIcon.classList.add("header-search__icon");
    cityButton.appendChild(locIcon);
    citiesSection.appendChild(cityButton);
    cityButton.addEventListener("click", function () {
      selectedCity = fcity;
      renderCurrent(selectedCity);
      renderForecast(selectedCity);
      citiesSection.classList.remove("header__search--open");
    });
    const cityName = document.createElement("span");
    cityName.classList.add("header__button--cityname");
    const searchedWord = document.createElement("span");
    searchedWord.classList.add("header__button--searched-word");

    searchedWord.textContent = fcity.name.slice(0, userText.length);

    cityName.appendChild(searchedWord);
    cityName.appendChild(
      document.createTextNode(fcity.name.slice(userText.length)),
    );
    cityButton.appendChild(cityName);
  }
});
