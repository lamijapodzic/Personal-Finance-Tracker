function addEntry() {
    const table = document.getElementById('expense-log-entries');
    const row = document.createElement('tr');
    row.innerHTML = `
        <td><input type="date"></td>
        <td>
            <select>
                <option value="Housing">Housing</option>
                <option value="Groceries">Groceries</option>
                <option value="Entertainment">Entertainment</option>
            </select>
        </td>
        <td><input type="number"></td>
        <td><input type="text"></td>
        <td><button class="btn btn-danger" onclick="deleteEntry(this)">Delete</button></td>
    `;
    table.appendChild(row);
}

function deleteEntry(button) {
    // Method & Event Handling 
        if (confirm("Are you sure you want to delete this entry?")) {
            button.closest("tr").remove();
        }
    }

// Form Validation (for the Budget Table inputs)
function validateForm() {
    const categories = ['housing', 'groceries', 'entertainment'];
    for (let category of categories) {
        const planned = document.getElementById(`planned-${category}`).value;
        const actual = document.getElementById(`actual-${category}`).value;

        if (planned<0 || actual<0) {
            alert(`Please enter correct values for ${category}.`);
            return false;
            
        }
    }
    return true;
}



// Difference Calculation
function calculateDifferences() {
    // Validate form before calculation
    if (!validateForm()) {
        return;  // Stop the calculation if validation fails
    }

    const categories = ['housing', 'groceries', 'entertainment'];
    categories.forEach(category => {
        const planned = parseFloat(document.getElementById(`planned-${category}`).value);
        const actual = parseFloat(document.getElementById(`actual-${category}`).value);
        
        // Calculate the difference and update the display
        const difference = planned - actual;
        document.getElementById(`difference-${category}`).innerText = difference;
    });
}

function fetchServerData() {
    // Create a new XMLHttpRequest object
    const xhr = new XMLHttpRequest();

    // Configure it: GET-request for a URL (can be a server endpoint or a file, e.g., data.json)
    xhr.open('GET', 'data.json', true);

    // Set up the callback for when the request is completed
    xhr.onload = function () {
        if (xhr.status === 200) {
            // Parse the JSON response
            const data = JSON.parse(xhr.responseText);
            
            // Display the data (example: appending to a container)
            const container = document.getElementById('ajax-output');
            container.innerHTML = '';
            data.forEach(item => {
                const p = document.createElement('p');
                p.innerText = `Category: ${item.category}, Amount: ${item.amount}`;
                container.appendChild(p);
            });
        } else {
            console.error('Failed to fetch data:', xhr.statusText);
        }
    };

    // Handle errors
    xhr.onerror = () => {
        console.error('Request failed');
    };

    // Send the request
    xhr.send();
}


// Weather Fetching
async function getWeather() {
    const city = document.getElementById('city-name').value;

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    fetch(`/api/weather?city=${encodeURIComponent(city)}`)
        .then(response => {
            if (!response.ok) throw new Error('City not found or server error');
            return response.json();
        })
        .then(data => {
            document.getElementById('weather-info').innerHTML = `
                <h2>Weather in ${data.name}, ${data.sys.country}</h2>
                <p>Temperature: ${data.main.temp} °C</p>
                <p>Weather: ${data.weather[0].description}</p>
                <p>Humidity: ${data.main.humidity} %</p>
                <p>Wind Speed: ${data.wind.speed} m/s</p>
            `;
        })
        .catch(err => {
            console.error("Error fetching weather data:", err);
            alert("Could not fetch weather data. Please try again later.");
        });
}
