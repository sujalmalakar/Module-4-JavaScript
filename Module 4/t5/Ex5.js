fetch("https://api.chucknorris.io/jokes/random")
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        console.log("Random Chuck Norris Joke:");
        console.log(data.value);
    })
    .catch(error => {
        console.error("Fetch Error:", error.message);
    });