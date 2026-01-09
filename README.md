# Promises & Asynchornous JS
-   `Promise` - object (made from a class) that is a placeholder/I Owe You for future data.
    -   Promise can be in 3 states:
        -   pending - waiting for our response
        -   fulfilled - successfully gotten a reponse
        -   rejected - we failed to get the information we wanted
            -   timesout
            -   no-access
            -   server error/incorrectend point

## Old School - Chaining Promises
-   `.then(returnValue)` - is code you want to try to run with the return value of a promise,
-   `.catch(err)` - code to run if you receive an error (rejection from a promise)
-   `.finally()` - code that runs at the end EVERYTIME, whether it errors out or not

## Promise Composition tools
-   Purpose - allow us to run multiple concurrent (at the same time) tasks

### Tools:
-   `Promise.all([])` - performs multiple async operations at the same time, and waits for ALL to finish before going to the next (then) stage (AND logical operator, all have to be true)
    -   If one operation (fetch) fails, it fails the whole promise right away and doesnt wait for other operations to complete
-   `Promise.allSettled([])` - same all Promise.all() but waits for all operations to complete before fulfulling or rejection
-   `Promise.any([])` - runs multiple async operations concurrently any will accept, will fulfill with the first returned value
    -    only fails if all operations fail. (logical OR operator, just needs one to be true), doesnt wait once it gets a reponse
-   `Promise.race([])` - same as any, but continues to finish promises even after the first one returns.
    -   does wait once it gets a response, allows the rest to complete.


## New School: Async & Await:
-   `async` - is put at the start of a function, to signify it will be an asynchonous function
    - `async` functions always return a promise
-   `await` - inside an async function, if code is preceded `await` keyword. function will wait all code to be finished/returned before going to the next line.