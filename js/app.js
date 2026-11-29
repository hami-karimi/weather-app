// const title = document.querySelector("#title");
// title.textContent = "Weather App";
const currentWeather = {
  temperature: "۱۴",
  description: "باران ملایم",
  min: "۱۷",
  max: "۲۱",
};
function renderCurrent(weatherData){
    document.querySelector("#temperature").textContent=`${weatherData.temperature}°`;
    document.querySelector("#description").textContent=weatherData.description;
    document.querySelector("#min-temperature").textContent=`${weatherData.min}°`;
    document.querySelector("#max-temperature").textContent=`${weatherData.max}°`;

};
renderCurrent(currentWeather);