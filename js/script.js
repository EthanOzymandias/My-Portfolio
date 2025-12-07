
//Form Validation
document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("contactForm");
    const response = document.getElementById("responseMessage");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            response.style.color = "red";
            response.textContent = "Please fill in all fields.";
        } else if (!email.includes("@")) {
            response.style.color = "red";
            response.textContent = "Please enter a valid email address.";
        } else {
            response.style.color = "green";
            response.textContent = "Your Messege has been delivered! Thank you!";
            form.reset();
        }
    });
});


const cities = {
    reno: {
        name: "Reno, Nevada",
        lat: 39.5296,
        lon: -119.8138,
        element: "renoWeather"
    },
    livonia: {
        name: "Livonia, Michigan",
        lat: 42.3971,
        lon: -83.3733,
        element: "livoniaWeather"
    }
};

function fetchWeather(city) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true&temperature_unit=fahrenheit
`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            const weather = data.current_weather;
            document.getElementById(city.element).innerHTML = `
                <h2>${city.name}</h2>
                <p>Temperature: ${weather.temperature}°F</p>
                <p>Wind Speed: ${weather.windspeed} mph</p>
            `;
        })
        .catch(error => {
            document.getElementById(city.element).innerHTML =
                "<p>Failed to load weather data.</p>";
            console.error(error);
        });
}

fetchWeather(cities.reno);
fetchWeather(cities.livonia);
