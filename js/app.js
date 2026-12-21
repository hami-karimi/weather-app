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
let isLoading = false;
const loadpage = document.querySelector(".loading");
const elementsToHide = document.querySelectorAll("main , .header__date");
const error = document.querySelector(".error-overlay");
const errorButton = document.querySelector(".error-popup__retry");
const todayDateShow = document.querySelector(".header__date-text");
const body = document.body;
updateTheme();
function updateTheme() {
  const liveTime = new Date();
  const currentTime = liveTime.getHours();
  if (currentTime >= 6 && currentTime < 18) {
    body.classList.remove("night");
  } else {
    body.classList.add("night");
  }
}
// setInterval(updateTheme, 60000);
function datecatch() {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=35.69&longitude=51.39&current=temperature_2m&timezone=Asia/Tehran`;
  return url;
}
async function getDate() {
  try {
    const url = datecatch();
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("تاریخ روز دریافت نشد");
    }
    const data = await response.json();
    const todayDate = data.current.time;
    const dateOnly = todayDate.split("T")[0];
    const dateObject = new Date(`${dateOnly}T00:00:00Z`);
    const formattedDate = dateObject.toLocaleDateString("fa-IR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      timeZone: "UTC",
    });
    todayDateShow.textContent = formattedDate;
  } catch {
    const today = new Date();

    const formattedDate = today.toLocaleDateString("fa-IR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });

    todayDateShow.textContent = formattedDate;
  }
}
getDate();
function buildUrl(city) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&forecast_days=7&timezone=auto`;
  return url;
}
async function getWeather(city) {
  const url = buildUrl(city);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("دریافت اطلاعات با شکست مواجه شد !!");
  }
  const data = await response.json();
  const todayWeather = data.current.temperature_2m;
  city.temperature = todayWeather;
  const todayWeatherTemp = data.current.weather_code;
  const todayWeatherTempInfo = weatherCodeMap[todayWeatherTemp];
  const todayWeatherTempInfos = weatherTypes[todayWeatherTempInfo];
  city.description = todayWeatherTempInfos.description;
  city.icon = todayWeatherTempInfos.icon;
  city.nightIcon = todayWeatherTempInfos.nightIcon;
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
}
const weatherTypes = {
  clear: {
    description: "آسمان صاف",
    icon: "./assets/Sun.svg",
    nightIcon: "./assets/Moon.svg",
  },
  mostlyClear: {
    description: "عمدتاً صاف",
    icon: "./assets/Sun-cloud.svg",
    nightIcon: "./assets/Moon-cloud.svg",
  },
  partlyCloudy: {
    description: "نیمه‌ابری",
    icon: "./assets/Sun-cloud-hailstone.svg",
    nightIcon: "./assets/Moon-cloud-hailstone.svg",
  },
  cloudy: {
    description: "کاملاً ابری",
    icon: "./assets/Cloud.svg",
    nightIcon: "./assets/Cloud.svg",
  },
  fog: {
    description: "مه‌آلود",
    icon: "./assets/Cloud-little-rain.svg",
    nightIcon: "./assets/Cloud-little-rain.svg",
  },
  drizzle: {
    description: "باران نم‌نم",
    icon: "./assets/Cloud-little-rain.svg",
    nightIcon: "./assets/Moon-cloud-little-rain.svg",
  },
  rain: {
    description: "بارانی",
    icon: "./assets/Sun-cloud-mid-rain.svg",
    nightIcon: "./assets/Moon-cloud-mid-rain.svg",
  },
  snow: {
    description: "برفی",
    icon: "./assets/Cloud-snow.svg",
    nightIcon: "./assets/Moon-cloud-little-snow.svg",
  },
  rainShowers: {
    description: "رگبار باران",
    icon: "./assets/Big-rain-drops.svg",
    nightIcon: "./assets/Big-rain-drops.svg",
  },
  snowShowers: {
    description: "رگبار برف",
    icon: "./assets/Big-snow.svg",
    nightIcon: "./assets/Big-snow.svg",
  },
  thunderstorm: {
    description: "رعدوبرق",
    icon: "./assets/Cloud-3-zap.svg",
    nightIcon: "./assets/Moon-cloud-zap.svg",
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
function renderCurrent(weatherData) {
  document.querySelector("#temperature").textContent =
    `${weatherData.temperature.toLocaleString("fa-IR")}°`;
  document.querySelector("#description").textContent = weatherData.description;
  document.querySelector("#min-temperature").textContent =
    `${weatherData.min.toLocaleString("fa-IR")}°`;
  document.querySelector("#max-temperature").textContent =
    `${weatherData.max.toLocaleString("fa-IR")}°`;
  document.querySelector(".header__city").value = weatherData.name;
  let currentIcon = weatherData.icon;

  if (body.classList.contains("night")) {
    currentIcon = weatherData.nightIcon || weatherData.icon;
  }
  document.querySelector(".today-weather__icon").src = currentIcon;
}

async function loadCityWeather(city) {
  if (isLoading) {
    return;
  }
  try {
    isLoading = true;
    for (const element of elementsToHide) {
      element.classList.add("hide");
    }
    loadpage.classList.add("loading--active");
    await getWeather(city);
    renderCurrent(city);
    renderForecast(city);
  } catch {
    error.classList.add("error-overlay--active");
  } finally {
    isLoading = false;
    loadpage.classList.remove("loading--active");
    for (const element of elementsToHide) {
      element.classList.remove("hide");
    }
  }
}
errorButton.addEventListener("click", function () {
  error.classList.remove("error-overlay--active");
  loadCityWeather(selectedCity);
});
const savedCityName = localStorage.getItem("selectedCity");
const savedCity = cities.find(function (city) {
  return city.name === savedCityName;
});
let selectedCity = savedCity || cities[0];
loadCityWeather(selectedCity);
const weeklyForecast = document.querySelector(".weekly-forecast__list");
function refreshTheme() {
  updateTheme();
  if (selectedCity.temperature !== null) {
    renderCurrent(selectedCity);
  }
}

setInterval(refreshTheme, 60000);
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

const citiesSection = document.createElement("div");
citiesSection.classList.add("header__search");
const searchBar = document.querySelector(".header__location");
searchBar.appendChild(citiesSection);

for (const city of cities) {
  const cityButton = document.createElement("button");
  cityButton.classList.add("header__button");
  const locIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");

  locIcon.setAttribute("viewBox", "0 0 18 22");
  locIcon.setAttribute("width", "18");
  locIcon.setAttribute("height", "22");
  locIcon.setAttribute("fill", "currentColor");

  const locPath = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "path",
  );

  locPath.setAttribute(
    "d",
    "M9 21.7279L2.636 15.3639C1.37734 14.1052 0.520186 12.5016 0.172928 10.7558C-0.17433 9.00995 0.00390685 7.20035 0.685099 5.55582C1.36629 3.9113 2.51984 2.50569 3.99988 1.51677C5.47992 0.527838 7.21997 0 9 0C10.78 0 12.5201 0.527838 14.0001 1.51677C15.4802 2.50569 16.6337 3.9113 17.3149 5.55582C17.9961 7.20035 18.1743 9.00995 17.8271 10.7558C17.4798 12.5016 16.6227 14.1052 15.364 15.3639L9 21.7279ZM13.95 13.9499C14.9289 12.9709 15.5955 11.7236 15.8655 10.3658C16.1356 9.00795 15.9969 7.60052 15.4671 6.32148C14.9373 5.04244 14.04 3.94923 12.8889 3.18009C11.7378 2.41095 10.3844 2.00043 9 2.00043C7.61556 2.00043 6.26221 2.41095 5.11109 3.18009C3.95996 3.94923 3.06275 5.04244 2.53292 6.32148C2.00308 7.60052 1.86442 9.00795 2.13445 10.3658C2.40449 11.7236 3.07111 12.9709 4.05 13.9499L9 18.8999L13.95 13.9499V13.9499ZM9 10.9999C8.46957 10.9999 7.96086 10.7892 7.58579 10.4141C7.21072 10.0391 7 9.53036 7 8.99992C7 8.46949 7.21072 7.96078 7.58579 7.58571C7.96086 7.21064 8.46957 6.99992 9 6.99992C9.53043 6.99992 10.0391 7.21064 10.4142 7.58571C10.7893 8.21064 11 8.46949 11 8.99992Z",
  );

  locIcon.appendChild(locPath);
  locIcon.classList.add("header-search__icon");
  cityButton.appendChild(locIcon);
  cityButton.appendChild(document.createTextNode(city.name));
  citiesSection.appendChild(cityButton);
  cityButton.addEventListener("click", function () {
    selectedCity = city;
    localStorage.setItem("selectedCity", selectedCity.name);
    loadCityWeather(selectedCity);
    citiesSection.classList.remove("header__search--open");
  });
}
const searchInput = document.querySelector(".header__city");
const backButton = document.querySelector(".header__back");
const clearButton = document.querySelector(".header__clear");
searchInput.addEventListener("click", function () {
  citiesSection.classList.toggle("header__search--open");
});
backButton.addEventListener("pointerdown", function (event) {
  event.preventDefault();
});

clearButton.addEventListener("pointerdown", function (event) {
  event.preventDefault();
});
backButton.addEventListener("click", function () {
  citiesSection.classList.remove("header__search--open");
  searchInput.blur();
});
clearButton.addEventListener("click", function () {
  searchInput.value = "";
  searchInput.focus();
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
    const locIcon = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "svg",
    );

    locIcon.setAttribute("viewBox", "0 0 18 22");
    locIcon.setAttribute("width", "18");
    locIcon.setAttribute("height", "22");
    locIcon.setAttribute("fill", "currentColor");

    const locPath = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path",
    );

    locPath.setAttribute(
      "d",
      "M9 21.7279L2.636 15.3639C1.37734 14.1052 0.520186 12.5016 0.172928 10.7558C-0.17433 9.00995 0.00390685 7.20035 0.685099 5.55582C1.36629 3.9113 2.51984 2.50569 3.99988 1.51677C5.47992 0.527838 7.21997 0 9 0C10.78 0 12.5201 0.527838 14.0001 1.51677C15.4802 2.50569 16.6337 3.9113 17.3149 5.55582C17.9961 7.20035 18.1743 9.00995 17.8271 10.7558C17.4798 12.5016 16.6227 14.1052 15.364 15.3639L9 21.7279ZM13.95 13.9499C14.9289 12.9709 15.5955 11.7236 15.8655 10.3658C16.1356 9.00795 15.9969 7.60052 15.4671 6.32148C14.9373 5.04244 14.04 3.94923 12.8889 3.18009C11.7378 2.41095 10.3844 2.00043 9 2.00043C7.61556 2.00043 6.26221 2.41095 5.11109 3.18009C3.95996 3.94923 3.06275 5.04244 2.53292 6.32148C2.00308 7.60052 1.86442 9.00795 2.13445 10.3658C2.40449 11.7236 3.07111 12.9709 4.05 13.9499L9 18.8999L13.95 13.9499V13.9499ZM9 10.9999C8.46957 10.9999 7.96086 10.7892 7.58579 10.4141C7.21072 10.0391 7 9.53036 7 8.99992C7 8.46949 7.21072 7.96078 7.58579 7.58571C7.96086 7.21064 8.46957 6.99992 9 6.99992C9.53043 6.99992 10.0391 7.21064 10.4142 7.58571C10.7893 8.21064 11 8.46949 11 8.99992Z",
    );

    locIcon.appendChild(locPath);
    locIcon.classList.add("header-search__icon");
    cityButton.appendChild(locIcon);
    citiesSection.appendChild(cityButton);
    cityButton.addEventListener("click", function () {
      selectedCity = fcity;
      localStorage.setItem("selectedCity", fcity.name);
      loadCityWeather(selectedCity);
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
