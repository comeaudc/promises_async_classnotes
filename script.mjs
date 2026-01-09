// // Create a Promise object that resolves after one second.
const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Guess this worked!");
  }, 1000);
});

// // Add some then() methods to handle additional tasks.
myPromise
  .then((x) => x + " Again?")
  .then((x) => x + " Third time!")
  .then((x) => {
    return x + " Promises are cool.";
  })
  .then((x) => {
    console.log(x);
  })
  .catch((err) => {
    console.error(err);
  });

async function runPromise() {
  try {
    let x = await myPromise;

    x = (await x) + " Again?";

    x = (await x) + " Third Time";

    x = (await x) + " Promises are cool.";

    console.log(x);
  } catch (err) {
    console.error(err);
  }
}

runPromise();

// new Promise((resolve, reject) => {
//   console.log("Initial");

//   resolve();
// })
//   .then(() => {
//     throw new Error("Something failed");

//     console.log("Do this");
//   })
//   .catch((err) => {
//     console.error("Do that");
//   })
//   .then(() => {
//     console.log("Do this, no matter what happened before");
//   });

// const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// wait(10 * 1000)
//   .then(() => saySomething("10 seconds"))
//   .catch(()=>{console.log('You failed')});

// Automatically you in (Promise)
//  Fetch your profile data (Promise)
//  Cart data to populate your cart (Promise)
//  Gets Weather Data (Promise)

// function resolveAfterSeconds(t) {
//   const myPromise = new Promise((resolve,reject) => {
//     setTimeout(() => {
//       reject("Done!");
//     }, t * 1000);
//   });

//   return myPromise;
// }

// async function testAwait() {
//   try {
//     console.log("Testing...");

//     // running of function stops right here and WAITS for the response of the promise
//     const result = await resolveAfterSeconds(2);

//     console.log(result);
//   } catch (error) {
//     console.error('❌', error.message)
//   }
// }

// testAwait();

// doSomething()
//   .then((result) => doSomethingElse(result))
//   .then((newResult) => doThirdThing(newResult))
//   .then((finalResult) => console.log(`Got the final result: ${finalResult}`))
//   .catch(failureCallback);

// async function performPromiseStuff(){
//     try {
//         let result = await doSomething();

//         let newResult = await doSomethingElse(result);

//         let finalResult = await doThirdThing(newResult);

//         console.log(finalResult);

//     } catch (err) {
//         console.error(err.message)
//     }
// }
