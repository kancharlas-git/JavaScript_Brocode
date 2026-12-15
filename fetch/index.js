//fetch =function used for making HTTp requests to fetch resources(json style data, images, files)

//simplifies asynchronous data fetching in java script and used for interacting with APIs to retrive and send data asnchronously over the web

//fecth(url,{method: "GET"})

// fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
//   .then((response) => {
//     if (!response.ok) {
//       throw new Error("Could not fetch resource");
//     }
//     return response.json();
//   })
//   .then((data) => console.log(data.weight))
//   .catch((error) => console.error(error));

async function fecthData() {
  try {
    const response = await fetch(
      "https://pokeapi.co/api/v2/pokemon/typhlosion",
    );
    if (!response.ok) {
      throw new Error("Could not fect resource");
    }
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

fecthData();
