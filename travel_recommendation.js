const searchbar = document.getElementById("search-bar");
const searchBtn = document.getElementById("search-btn");
const clearBtn = document.getElementById("clear-btn");
const results = document.getElementById("results");

async function filterData(text) {
    try {
        const res = await fetch("./travel_recommendation_api.json");
        const data = await res.json();

        const cleanedText = text.trim().toLowerCase();

        if (cleanedText === "beach" || cleanedText === "beaches") {
            return data.beaches;
        }

        if (cleanedText === "temple" || cleanedText === "temples") {
            return data.temples;
        }

        if (cleanedText === "country" || cleanedText === "countries") {
            // Return all cities from every country
            return data.countries.flatMap(country => country.cities);
        }

        return [];
    } catch (error) {
        console.error(error);
        return [];
    }
}

function displayResults(results) {
    const container = document.getElementById("results");

    container.innerHTML = "";

    if (results.length === 0) {
        container.innerHTML = "<h2>No recommendations found.</h2>";
        return;
    }

    results.forEach(place => {
        container.innerHTML += `
            <div class="card">
                <img src="${place.imageUrl}" alt="${place.name}">
                <div class="card-content">
                    <h2>${place.name}</h2>
                    <p>${place.description}</p>
                </div>
            </div>
        `;
    });
}

searchBtn.addEventListener("click", async () => {
    const keyword = searchbar.value;

    const recommendations = await filterData(keyword);

    displayResults(recommendations);
});

clearBtn.addEventListener("click", () => {
    searchbar.value = "";
    document.getElementById("results").innerHTML = "";
});