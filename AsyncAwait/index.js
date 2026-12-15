//Promise is an object that manages asynchronous operations. Wrap a promise object around asynchronouse code
//new promise(resolev,reject)=>{asynchronous code}

//do these chores in order

// 1. Walk the dog
// 2. CLeah the kitchen
// 3. Take out the trash

//Async makes a function to return a promise
//Await makes async function wait for the promise

function walkDog() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const walkDog = true;

      if (walkDog) {
        resolve("You walk the dog");
      } else {
        reject("You did not walk the dog");
      }
    }, 1500);
  });
}

function cleanKitchen() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let isKitchenCleaned = true;
      if (isKitchenCleaned) {
        resolve("You clean the kitchen");
      } else {
        reject("You did not clean the kitchen");
      }
    }, 2500);
  });
}

function takeoutTrash() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const isTrashTakenout = false;
      if (isTrashTakenout) {
        resolve("You take out the trash");
      } else {
        reject("You did not take out the trash");
      }
    }, 500);
  });
}

walkDog()
  .then((value) => {
    console.log(value);
    return cleanKitchen();
  })
  .then((value) => {
    console.log(value);
    return takeoutTrash();
  })
  .then((value) => {
    console.log(value);
    console.log("You finished all the chores");
  })
  .catch((error) => console.log(error));

//Using Async and Await

async function doChores() {
  try {
    const walkDogresult = await walkDog();
    console.log(walkDogresult);

    const cleanKitchecnResult = await cleanKitchen();
    console.log(cleanKitchecnResult);

    const takeoutTrashresult = await takeoutTrash();
    console.log(takeoutTrashresult);

    console.log("You finished all the chores");
  } catch (error) {
    console.error(error);
  }
}

doChores();
