const form = document.getElementById("jokeForm");
const input = document.getElementById("query");
const resultsDiv = document.getElementById("results");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const queryValue = input.value.trim();

    resultsDiv.innerHTML = "";
    if (queryValue === "") {
        resultsDiv.innerHTML = "<p>Please enter a search term.</p>";
        return;
    }

    resultsDiv.innerHTML = "<p>Searching for jokes...</p>";

    const url = `https://api.chucknorris.io/jokes/search?query=${encodeURIComponent(queryValue)}`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                // Throw an error to be caught by the .catch() block
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            resultsDiv.innerHTML = "";

            if (data.result.length === 0) {
                resultsDiv.innerHTML = "<p>No Chuck Norris jokes found for that query.</p>";
                return;
            }

            data.result.forEach(jokeObj => {
                const article = document.createElement("article");
                article.className = "joke-item"; // Optional: Add a class for styling

                const p = document.createElement("p");
                p.textContent = jokeObj.value;

                article.appendChild(p);
                resultsDiv.appendChild(article);
            });
        })
        .catch(error => {
            console.error("Fetch error:", error);
            resultsDiv.innerHTML = `<p class="error">Error retrieving jokes: ${error.message}. Please try again later.</p>`;
        });
});