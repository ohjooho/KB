const hello = require("./hello.js");
const user = require("./name.js");
const c = require("ansi-colors");

hello(user.user1);
console.log(hello(c.green(user.user1)));