function wait3sec() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("done"), 3000);
    })
}

async function main() {
    console.log("start");
    const result = await wait3sec(); //Wait until function wait3sec() is done.
    console.log(result);
    console.log("next conde");
}

main();