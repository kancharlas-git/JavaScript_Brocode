//Promise is an object that manages asynchronous operations. Wrap a promise object around asynchronouse code
//new promise(resolev,reject)=>{asynchronous code}

//do these chores in order

// 1. Walkt the dog
// 2. CLeah the kitchen
// 3. Take out the trash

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
