// Dummy weather data for Indian cities
const dummyWeather = {
  delhi: { temp: "33°C", feelsLike: "35°C", humidity: "45%", wind: "11 km/h", description: "Sunny", icon: "01d" },
  mumbai: { temp: "29°C", feelsLike: "32°C", humidity: "78%", wind: "15 km/h", description: "Rainy", icon: "10d" },
  chennai: { temp: "31°C", feelsLike: "34°C", humidity: "68%", wind: "13 km/h", description: "Partly Cloudy", icon: "02d" },
  kolkata: { temp: "28°C", feelsLike: "30°C", humidity: "75%", wind: "10 km/h", description: "Overcast", icon: "04d" },
  bengaluru: { temp: "25°C", feelsLike: "26°C", humidity: "70%", wind: "9 km/h", description: "Cloudy", icon: "03d" },
  hyderabad: { temp: "30°C", feelsLike: "33°C", humidity: "65%", wind: "12 km/h", description: "Humid", icon: "02d" },
  guwahati: { temp: "27°C", feelsLike: "29°C", humidity: "80%", wind: "8 km/h", description: "Light Rain", icon: "10d" },
  jaipur: { temp: "34°C", feelsLike: "36°C", humidity: "40%", wind: "14 km/h", description: "Hot and Dry", icon: "01d" },
  lucknow: { temp: "32°C", feelsLike: "35°C", humidity: "60%", wind: "12 km/h", description: "Hazy", icon: "50d" },
  pune: { temp: "26°C", feelsLike: "28°C", humidity: "72%", wind: "9 km/h", description: "Cool Breeze", icon: "03d" },
  ahmedabad: { temp: "35°C", feelsLike: "38°C", humidity: "42%", wind: "10 km/h", description: "Scorching Heat", icon: "01d" },
  chandigarh: { temp: "30°C", feelsLike: "32°C", humidity: "58%", wind: "11 km/h", description: "Clear Sky", icon: "01d" },
};

// Event listener for search
document.getElementById("search-btn").addEventListener("click", () => {
  const input = document.getElementById("location-input").value.trim().toLowerCase();
  const weather = dummyWeather[input];

  if (weather) {
    document.getElementById("location-name").textContent = "📍 " + input.charAt(0).toUpperCase() + input.slice(1);
    document.getElementById("temp").textContent = weather.temp;
    document.getElementById("feels-like").textContent = weather.feelsLike;
    document.getElementById("humidity").textContent = weather.humidity;
    document.getElementById("wind").textContent = weather.wind;
    document.getElementById("weather-desc").textContent = weather.description;
    document.querySelector(".weather-icon").src = https//openweathermap.org/img/wn/${weather.icon}@2x.png;
  } else {
    alert("City not found! Try Delhi, Mumbai, Guwahati, Jaipur, Pune, or Kolkata.");
  }
});