//waiting for the document to load
document.addEventListener("DOMContentLoaded", () => {
  //hamburger menu
  const hamburger = document.querySelector(".hamburger"); //selecting the hamburger menu//
  const navMenu = document.querySelector(".navMenu");
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("open"); //making the class appear and disappear on click//
  });
  document.querySelectorAll(".navMenu a").forEach((link) => {
    //selecting all the links in the nav menu//
    link.addEventListener("click", () => {
      //adding event listener to each link//
      navMenu.classList.remove("open"); //close the menu when a link is clicked//
    });
  });
});
//weather API
const apiKey = "0b4aea4d9f7e9793bee866fd19f9c1ff";
const city = "Taghazout";
async function getWeather() {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("city not found or API has an error");
    }
    const data = await response.json();
    //  Update section with plain text only
    document.getElementById("temp").textContent = `${data.main.temp}°C`;
    document.getElementById("wind").textContent = `${data.wind.speed} km/h`;
    document.getElementById(
      "waves"
    ).textContent = `${data.main.humidity}% Humidity`;
  } catch (error) {
    console.error("Weather fetch error:", error);
    document.getElementById("temp").textContent = "Weather unavailable";
    document.getElementById("wind").textContent = "Weather unavailable";
    document.getElementById("waves").textContent = "Weather unavailable";
  }
}
console.log(
  document.getElementById("temp").textContent,
  document.getElementById("wind").textContent,
  document.getElementById("waves").textContent
);
// Call the function to fetch weather data when the page loads
getWeather();
// Smooth scroll for nav links
document.querySelectorAll('.navMenu a[href^="#"]').forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});
