//Async/await
//Async = makes a function return a promise
//await = makes an async function wait for a promise

function washcloths() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const washedClothes = true;
            if (washedClothes) {
                resolve("You wash the clothes");
            } else {
                reject("You Didn't wash the clothes");
            }
        }, 1500);
    });
}
function takeShower() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const takenSower = true;
            if (takenSower) {
                resolve("You take the shower");
            } else {
                reject("You Didn't take the shower");
            }
        }, 2500);
    });
}
function eatSomething() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const eatenSomething = true;
            if (eatenSomething) {
                resolve("You eat  rice");
            } else {
                reject("You Didn't eat  rice");
            }
        }, 1000);
    });
}

async function doWork() {
    try {
        const washClothResult = await washcloths();
        console.log(washClothResult);
        const takeShowerResult = await takeShower();
        console.log(takeShowerResult);
        const eatSomethingResult = await eatSomething();
        console.log(eatSomethingResult);
        
    } catch (error) {
        console.log(error);
        
    }
}
    
doWork();