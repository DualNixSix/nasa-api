const NasaAPI = "https://api.nasa.gov/planetary/apod?api_key=API KEY GOES HERE";

const dailyButton = document.getElementById("dailyButton");
const dateButton = document.getElementById("dateButton");

dailyButton.addEventListener("click", async () => {
    const nasaResponse = await fetch(NasaAPI);
    const nasaData = await nasaResponse.json();

    document.getElementById("image").innerHTML = `<img src="${nasaData.url}">`;
});

dateButton.addEventListener("click", async () => {
    const date = document.getElementById("date").value;
//  date  YYYY-MM-DD  The date of the APOD image to retrieve
    const url = `${NasaAPI}&date=${date}`;

    const nasaResponse = await fetch(url);
    const nasaData = await nasaResponse.json();

    document.getElementById("image2").innerHTML = `<img src="${nasaData.url}">`;
});
