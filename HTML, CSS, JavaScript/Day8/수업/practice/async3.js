function wait3sec() {
    let p = new Promise((resolve)=> {
        setTimeout(() => {
            resolve("done"); //1. resolve안의 done이
        }, 3000);
    }); //resolve and reject is name of the function
    return p;
}

console.log("start");

wait3sec().then((x) => { //여기 then안의 x 에서 받아줌. 근데 받기만하면되는게 아니라 익명함수로 아래 콘솔 돌려야하므로
    console.log(x);
    console.log("next code");
});

//but it seems bit complicated. Thats why async/await came out. lets move on to async4.js