const cities = [
  {
    name: "قم",
    temperature: 14,
    description: "باران ملایم",
    icon: "./assets/Sun-cloud-hailstone.svg",
    min: 17,
    max: 21,

    forecast: [
      {
        day: "چهارشنبه",
        icon: "./assets/Sun-cloud-angled-rain2.svg",
        min: 16,
        max: 21,
      },
      {
        day: "پنجشنبه",
        icon: "./assets/Sun-cloud-angled-rain2.svg",
        min: 16,
        max: 21,
      },
      {
        day: "جمعه",
        icon: "./assets/Sun-cloud-angled-rain2.svg",
        min: 16,
        max: 21,
      },
      {
        day: "شنبه",
        icon: "./assets/Sun-cloud-angled-rain2.svg",
        min: 16,
        max: 21,
      },
      {
        day: "یکشنبه",
        icon: "./assets/Sun-cloud-angled-rain2.svg",
        min: 16,
        max: 21,
      },
      {
        day: "دوشنبه",
        icon: "./assets/Sun-cloud-angled-rain2.svg",
        min: 16,
        max: 21,
      },
    ],
  },
  {
    name: "تهران",
    temperature: 12,
    description: "بارانی",
    icon: "./assets/Cloud-mid-rain.svg",
    min: 17,
    max: 21,

    forecast: [
      {
        day: "چهارشنبه",
        icon: "./assets/Sun-cloud-angled-rain2.svg",
        min: 16,
        max: 21,
      },
      {
        day: "پنجشنبه",
        icon: "./assets/Sun-cloud-angled-rain2.svg",
        min: 16,
        max: 21,
      },
      {
        day: "جمعه",
        icon: "./assets/Sun-cloud-angled-rain2.svg",
        min: 16,
        max: 21,
      },
      {
        day: "شنبه",
        icon: "./assets/Sun-cloud-angled-rain2.svg",
        min: 16,
        max: 21,
      },
      {
        day: "یکشنبه",
        icon: "./assets/Sun-cloud-angled-rain2.svg",
        min: 16,
        max: 21,
      },
      {
        day: "دوشنبه",
        icon: "./assets/Sun-cloud-angled-rain2.svg",
        min: 160,
        max: 100,
      },
    ],
  },
];
function renderCurrent(weatherData) {
  document.querySelector("#temperature").textContent =
    `${weatherData.temperature}°`;
  document.querySelector("#description").textContent = weatherData.description;
  document.querySelector("#min-temperature").textContent =
    `${weatherData.min}°`;
  document.querySelector("#max-temperature").textContent =
    `${weatherData.max}°`;
  document.querySelector(".header__city").value = weatherData.name;
  document.querySelector(".today-weather__icon").src = weatherData.icon;
}
renderCurrent(cities[0]);
const weeklyForecast = document.querySelector(".weekly-forecast__list");

let selectedCity = cities[1];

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
    tempMaxNumber.textContent = `${dayForecast.max}°`;
    const tempMaxText = document.createElement("span");
    tempMaxText.textContent = "حداکثر";
    const forecastMinTemp = document.createElement("div");
    forecastMinTemp.classList.add("weekly-forecast__min");
    const tempMinNumber = document.createElement("span");
    tempMinNumber.textContent = `${dayForecast.min}°`;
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
renderForecast(selectedCity);
renderForecast(selectedCity);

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
    console.log(selectedCity);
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
