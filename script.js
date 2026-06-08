async function getWeather() {

    const cityName =
    document.getElementById("city").value;

    const apiKey =
    "2acc4f72a64817489a96badeeb23f96d";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        console.log(data);

        if(data.cod == "404"){

            document.getElementById("weatherResult")
            .innerHTML = "City not found";

            return;
        }

        const iconCode = data.weather[0].icon;

        const iconUrl =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        const weatherInfo = `
            <h2>${data.name}</h2>

            <img src="${iconUrl}">

            <p>Temperature: ${data.main.temp} °C</p>

            <p>Weather: ${data.weather[0].main}</p>

            <p>Humidity: ${data.main.humidity}%</p>

            <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;

        document.getElementById("weatherResult")
        .innerHTML = weatherInfo;

    }

    catch(error){

        document.getElementById("weatherResult")
        .innerHTML = "Something went wrong";

        console.log(error);

    }

}