//fetch =function used for making HTTp requests to fetch resources(json style data, images, files)

//simplifies asynchronous data fetching in java script and used for interacting with APIs to retrive and send data asnchronously over the web

//fecth(url,{method: "GET"})

async function fetchData() {
  try {
    const pokemonName = document
      .getElementById("pokemonName")
      .value.toLowerCase();
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemonName}`,
    );
    if (!response.ok) {
      throw new Error("Could not fect resource");
    }
    const data = await response.json();
    const pokemonSprite = data.sprites.front_default;
    const imgElement = document.getElementById("pokemonSprite");
    imgElement.src = pokemonSprite;
    imgElement.style.display = "block";
  } catch (error) {
    console.error(error);
  }
}

fetchData();
