function wait3sec(callback) {
    console.log("start");
    setTimeout(()=> {
        callback("done");
    }, 3000);
}

wait3sec((result) => {
    console.log(result);
});

console.log("next code");

//next code should not comes out prior than "done"
//we use promise or async/await to solve this problem
//lets move on to async2.js