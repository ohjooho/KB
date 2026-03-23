/*
다음 함수를 화살표 함수로 다시 작성하세요

var getTriangle = function (base, height) {
    return base*height/2;
}

console.log('삼각형의 면적: ' getTriangle(5,2 ));
*/


var getTriangle = (base, height) => base*height/2;

console.log(`삼각형의 면적 : ${getTriangle(5, 2)}`);