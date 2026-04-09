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
            const takenSower = false;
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
                resolve("You eat the rice");
            } else {
                reject("You Didn't eat the rice");
            }
        }, 1000);
    });
}

washcloths().then(value => { console.log(value); return takeShower() })
    .then(value => { console.log(value); return eatSomething() })
    .then(value => { console.log(value); console.log("You have finished all the tasks") })
    .catch(error => console.error(error));
    