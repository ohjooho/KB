function wait3sec(callback) {
    setTimeout(()=> {
        callback("done");
    }, 3000);
}

console.log("start");

wait3sec((result) => {
    console.log("done");
    console.log("next code");
});

//first way to solve this problem is to inclue console.log("next code"); inside of the wait3sec(result) part.
//(put it inside of the callback function)
//lets try promise property. move on to async3.js