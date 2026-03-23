const c = require('ansi-colors');

function hello(name) {
    console.log(c.green(name) + '님');
    // running javascript in node server
}

hello("오주호");