const apiKey = 'cd0d39edf22b7dc68ac9ca51b7519c20';


function search() {
    const searchInput = document.getElementById('searchInput');
    const city = searchInput.value.trim();

    if (city !== "") {
        searchInput.value = "";
        updateWeather(city);
    } else {
        alert('Enter any city name');
    }
}


document.getElementById('searchInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        search();
    }
});




// data from api
async function getFetchData(endPoint, city) {
    const apiURL = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(apiURL);
    return response.json();
}



// Get correct weather icon filename
function getWeatherIcon(id) {
    if (id >= 200 && id <= 232) return 'thunderstorm.png';
    if (id >= 300 && id <= 321) return 'drizzle.png';
    if (id >= 500 && id <= 531) return 'rain.png';
    if (id >= 600 && id <= 622) return 'snow.png';
    if (id >= 701 && id <= 781) return 'mist.png';
    if (id === 800) return 'clear.png';
    if (id >= 801 && id <= 804) return 'clouds.png';
    return 'clear.png';
}

// Set current date
function setDate() {
    const dateElement = document.getElementById("date");
    const today = new Date();
    const options = { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' };
    dateElement.textContent = today.toLocaleDateString('en-US', options);
}

// Run when page loads
window.onload = setDate;

// Update the weather info in the UI
async function updateWeather(city) {
    const weatherData = await getFetchData('weather', city);

    if (weatherData.cod != 200) {
        alert("Enter a valid city name");
        return;
    }

    const {
        name,
        main: { temp, humidity },
        weather: [{ id, main }],
        wind: { speed }
    } = weatherData;

    // Update UI elements
    document.getElementById('cityName').textContent = name;
    document.querySelector('.weather h1').textContent = `${Math.round(temp)}°C`;
    document.getElementById('humidity').textContent = `${humidity}%`;
    document.getElementById('wind').textContent = `${speed} km/h`;
    document.getElementById('weatherIcon').src = `./image/${getWeatherIcon(id)}`;
    document.getElementById('date').textContent = new Date().toDateString();
}
