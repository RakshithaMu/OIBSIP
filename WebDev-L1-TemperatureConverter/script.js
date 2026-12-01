
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");
const clearBtn = document.getElementById("clearBtn");
const message = document.getElementById("message");

function convertTemperature() {
    const value = temperatureInput.value.trim();
    const temperature = Number(value);
    const unit = unitSelect.value;

    message.textContent = "";

    if (value === "" || !Number.isFinite(temperature)) {
        message.textContent = "Please enter a valid temperature.";
        return;
    }

    let celsius;

    if (unit === "C") {
        celsius = temperature;
    } else if (unit === "F") {
        celsius = (temperature - 32) * 5 / 9;
    } else {
        celsius = temperature - 273.15;
    }

    if (celsius < -273.15) {
        message.textContent =
            "Invalid temperature! It cannot be below absolute zero.";
        return;
    }

    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    document.getElementById("celsius").textContent =
        `${celsius.toFixed(2)} °C`;

    document.getElementById("fahrenheit").textContent =
        `${fahrenheit.toFixed(2)} °F`;

    document.getElementById("kelvin").textContent =
        `${kelvin.toFixed(2)} K`;
}

function clearConverter() {
    temperatureInput.value = "";
    unitSelect.value = "C";
    message.textContent = "";

    document.getElementById("celsius").textContent = "-- °C";
    document.getElementById("fahrenheit").textContent = "-- °F";
    document.getElementById("kelvin").textContent = "-- K";
}

convertBtn.addEventListener("click", convertTemperature);
clearBtn.addEventListener("click", clearConverter);
temperatureInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        convertTemperature();
    }
});
