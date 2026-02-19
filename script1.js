const apiKey = "7f4593c7c0a048dab8270851261902";

function showLoading(show) {
  document.getElementById("loading").style.display = show ? "block" : "none";
  document.getElementById("result").style.display = "none";
}

function getWeather() {
  const location = document.getElementById("locationInput").value;
  if (location === "") {
    alert("Please enter a city name");
    return;
  }
  fetchWeather(location);
}

function getCurrentLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      fetchWeather(`${lat},${lon}`);
    });
  } else {
    alert("Geolocation not supported");
  }
}

function fetchWeather(query) {
  showLoading(true);

  const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${query}&aqi=yes`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      showLoading(false);
      document.getElementById("result").style.display = "block";
      document.getElementById("city").innerText =
        `${data.location.name}, ${data.location.country}`;
      document.getElementById("temp").innerText =
        `🌡 ${data.current.temp_c} °C`;
      document.getElementById("condition").innerText =
        `☁ ${data.current.condition.text}`;
      document.getElementById("icon").src =
        "https:" + data.current.condition.icon;
    })
    .catch(() => {
      showLoading(false);
      alert("Location not found");
    });
}

