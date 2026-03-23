/*

ES6 화살표 함수와 this

1. Arrow Function (화살표 함수)
2. 일반 함수의 this
3. call / apply / bind
4. 화살표 함수의 this

MDN Arrow Function
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions

MDN this
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this

MDN bind
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind

MDN call
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/call

MDN apply
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/apply

*/


/*
----------------------------------------
1. 화살표 함수 (Arrow Function)
----------------------------------------

ES6에서 추가된 함수 표현식

기본 문법
(매실개변수) => { 행문 }

특징

1. function 키워드 대신 => 사용
2. 코드가 더 간결해진다
3. 실행문이 한 줄이면 return 생략 가능
4. 자신만의 this를 가지지 않는다
5. 주로 콜백 함수나 내부 함수에서 많이 사용된다
*/


/*
----------------------------------------
2. 일반 함수의 this
----------------------------------------

일반 함수의 this는
함수가 선언될 때 결정되는 것이 아니라

"어떻게 호출되었는지"에 따라 결정된다.
*/

let obj1 = {
    result: 0
};

obj1.add = function (x, y) { 
    this.result = x + y; //이상태에서 this는 아직 아무도 아님. 나를 호출한 녀석의 result에 값을 넣겠다는 설계도일 뿐.
};

obj1.add(3, 4); //obj1이라는 주머니 안에있는 add기능을 실행해 라고 명령했으니, 함수 내부의 this는 자연스럽게 obj1을 가리킴.

console.log("obj1:", obj1);

/*
obj1.add() 처럼
객체의 메서드로 호출했기 때문에

this는 obj1을 가리킨다.
*/

console.log("---------------------------------------");


/*
----------------------------------------
3. this가 바뀌는 경우
----------------------------------------

같은 함수라도
메서드 호출이 아니라

일반 함수 호출로 바뀌면
this가 달라질 수 있다.
*/

let obj2 = {
    result: 0
};

obj2.add = function (x, y) {
    this.result = x + y;
};

let add4 = obj2.add; // 생긴거는 obj2.add를 가져온 것 같지만, 결국 add만 가져온 꼴.

console.log(add4 === obj2.add);

add4(3, 4); // add만 가져왔고, add앞에 점이없으니 전역객체(window)를 바라보게 되고, obj2.result는 변하지 않음.
// 또한, obj2.add4(3,4);가 에러뜨는 이유는, add4는 obj2안에 생성한 것이 아닌, 전역공간에 생성한 것. 그러므로 obj2안에서 add4를
// 찾으려고하고 있으니 못 찾아서 에러가 뜨는 것. 만약 돌아가게 하고 싶으면 obj2.add4=add4;로 obj2안에 add4를 추가해줘야 함.

/*
비유로 이해해보자
- obj2.add : 회사(obj2) 금고에 보관된 회사의 직인(add). 사장이 직접 가져와서 찍으면(obj2.add) 그 도장은 효력 발휘.
- let add4 = obj2.add; : 근데 그 직인을 내가 뽀려서 내 가방(add4)에 넣었음.
- add4() : 내 가방에서 도장을 꺼내 찍는다 한들, 내 도장을 찍은 것이 아니기 때문에 회사(obj2)와 관련이 없음.
*/

/*
add4는 obj2.add와 같은 함수를 참조하지만

add4() 형태로 일반 함수 호출이 되었기 때문에
this는 obj2를 가리키지 않는다.
*/

console.log("obj2:", obj2);

console.log("---------------------------------------");


/*
----------------------------------------
4. call / apply / bind
----------------------------------------

일반 함수의 this를
원하는 객체에 연결할 수 있다.

call()
- this를 지정하고 즉시 실행
- 인수를 개별로 전달

apply()
- this를 지정하고 즉시 실행
- 인수를 배열로 전달

bind()
- this가 고정된 새로운 함수를 반환
- 즉시 실행되지 않는다
*/

let add5 = function (x, y) { 
    // 일단 이 함수는 this가 누구인지 모른다. 함수만 지정해줬지 객체는 없으니까.
    // 그래서 강제로 너의 주인은 누구다 라고 지정해줘야한다. 
    this.result = x + y;
};


/*
call() : 얘(obj)를 주인으로 모시고 당장 실행해
*/

let obj3 = {}; // 빈 주머니
// 자바스크립트는 "지금 없으면 새로 만들어서 넣어라 라는 규칙을 가지고 있음"
// 그래서 add5라는 함수 안에 this.result가 있는데 일단 obj3안에 result받는게 없잖아.
// 그럼에도 불구하고 this가 obj3를 받고 this.result (obj3.result)를 하면 빈 주머니 안에 result라는 칸을 만들고 거기에 값을 집어넣음
// 그렇기 때문에 console.log(obj3)의 결과가 제대로 나올 수 있는것.

add5.call(obj3, 3, 4);
// 1. add5 함수 내부의 this를 obj3로 딱 정한다.
// 2. x=3, y=4를 넣고 바로 실핸한다.
// 3. obj3.result = 3+4가 실행된다.

console.log("call 결과:", obj3);

/*
add5를 실행하는데
this를 obj3로 사용한다.

obj3.result = 3 + 4
*/

console.log("---------------------------------------");


/*
apply()
*/

let obj4 = {};

add5.apply(obj4, [5, 6]); // call과 거의 유사하나 인자를 배열 형태로 한번에 묶어서 전달한다는 점만 다름.

console.log("apply 결과:", obj4);

/*
this = obj4
함수 즉시 실행
인수는 배열로 전달

obj4.result = 5 + 6
*/

console.log("---------------------------------------");


/*
bind()
*/

let obj5 = {};

let boundAdd = add5.bind(obj5);
// bind는 함수를 실행하는것이 아닌, this가 고정된 새로운 함수를 만들어서 반환함.
// 1. add5의 복사본을 만드는데, 그 복사본은 this가 무조건 obj5로 고정되어있다.
// 2. 그 복사본을 boundAdd라는 이름의 변수에 저장.
// 3. 나중에 boundAdd(10, 20)을 하면 고정된 obj5의 result가 바뀐다.
boundAdd(10, 20);
// 따로 변수 지정 안하고 바로 쓰려면 add5.bind(obj5)(10,20); 이렇게 써도 무방함.
console.log("bind 결과:", obj5);

/*
bind는 함수를 즉시 실행하지 않는다.

대신
this가 obj5로 고정된
새로운 함수를 반환한다.


let boundAdd = function(x,y){
   add5.call(obj5,x,y)
}
boundAdd(10,20)
obj5.result = 30
*/


// call / apply → this 바꿔서 즉시 실행
// bind → this 고정된 새 함수 생성

console.log("---------------------------------------");


/*
----------------------------------------
5. 일반 함수 안의 내부 함수와 this
----------------------------------------

일반 함수 안에서 또 일반 함수를 만들면

내부 함수의 this는
바깥 객체를 자동으로 가리키지 않는다.
*/

let obj6 = {
    result: 0
};

obj6.add = function (x, y) {
// add의 주인은 obj6. 
    function inner() {
        this.result = x + y;
    }
// 그러나 inner안의 this는 다시 전역 객체가 됨. 
// 왜냐하면 내부함수인 Inner은 obj6의 메서드로서가 아니라 그냥 일반함수로 호출되기 때문.
// 하지만 일반함수로 호출되었다고 해서 외부에서 아무나 가져다 쓸 수 있는것은 아님. 안에 있는건 결국 밖에서 안보임.
// "내부 함수는 주인을 잃어버린다"는 자바스크립트의 유명한 설계적 허점.
// 자바스크립트 만든사람도 이부분은 결함이라고 인정함. ㅋㅋ 이건 재밌네.
    inner();
};

obj6.add(3, 4);

console.log("obj6:", obj6);

/*
inner는 obj6의 메서드가 아니라
일반 함수로 호출된다.

그래서 this는 obj6가 아니라
전역 객체(또는 undefined)가 될 수 있다.
*/

console.log("---------------------------------------");


/*
----------------------------------------
6. bind로 내부 함수의 this 고정
----------------------------------------

bind(this)를 사용하면

내부 함수의 this를
바깥 함수의 this에 연결할 수 있다.
*/

let obj7 = {
    result: 0
};

obj7.add = function (x, y) {

    function inner() {
        this.result = x + y; // (A)
    }

    const boundInner = inner.bind(this); // (B)
/*
처음에 들었던 의문은 분명히 this가 내부함수에 있으므로 obj7을 못받는다고 했는데, 왜 inner.bind는 (this)를 받는거지? 였음.
일단 A에서 사용하는 this와 B에서 사용하는 this는 완전히 다름.
근데 이제 this를 사용한 위치를 보자. A에서 사용한 this는 내부함수 안에서 사용했고, B에서 사용한 this는 밖에서 사용함.
그러므로 B에서 사용한 this는 A에서 사용한 this와 다르게 obj7을 받을 수 있음!

또한, inner.bind(this)와 inner.bind(obj7)은 결과값이 같음.
근데 왜 전자를 사용하냐함은, 자바스크립트 프로그래밍의 핵심은 재사용성 때문. 만약 inner.bind(obj7)으로 돌리면
일단 결과는 제대로 나오는데
let superObj = {result: 0, add: obj7.add};
superObj.add(1,2);
를 돌린다고 하였을 때 inner.bind는 obj7에 묶여있기떄문에 superObj의 result는 못바꾸고 멍청하게 obj7의 result를 바꾸고 앉았음.
하지만 inner.bind(this)로 썼을 때 superObj.add()를 실행하면 this가 superObj로 바뀌고, 내부 함수도 자연스럽게 새 주인인 superObj에 묶임.
*/
    boundInner();
};

obj7.add(3, 4);

console.log("obj7:", obj7);

console.log("---------------------------------------");


/*
----------------------------------------
7. 화살표 함수의 this
----------------------------------------

화살표 함수는 자신만의 this를 만들지 않는다.

대신
화살표 함수가 만들어질 당시의
바깥 스코프의 this를 그대로 사용한다.
*/

let obj8 = {
    result: 0
};

obj8.add = function (x, y) {

    const inner = () => {
        this.result = x + y;
    };

    inner();
};

obj8.add(3, 4);

console.log("obj8:", obj8);

/*
inner는 화살표 함수이므로
자신만의 this가 없다.

따라서 바깥 함수 obj8.add의
this를 그대로 사용한다.
*/

console.log("---------------------------------------");


/*
----------------------------------------
8. 객체 메서드와 화살표 함수
----------------------------------------

주의

객체 메서드를 화살표 함수로 작성하면
원하는 this가 나오지 않을 수 있다.

이유
화살표 함수는 자신만의 this가 없기 때문이다.
*/

let obj9 = {
    result: 0,
    add: (x, y) => {

        /*
        여기서 this는 obj9가 아니라
        바깥 스코프의 this이다.
        */

        console.log("화살표 메서드의 this:", this);
    }
};

obj9.add(1, 2);

console.log("---------------------------------------");


/*
----------------------------------------
9. 일반 함수와 화살표 함수 비교
----------------------------------------
*/

let obj10 = {
    value: 100,

    normalFunc: function () {
        console.log("일반 함수 this.value:", this.value);
    },

    arrowFunc: () => {

        /*
        화살표 함수는 자신의 this가 없기 때문에
        obj10을 자동으로 가리키지 않는다.
        */

        console.log("화살표 함수 this.value:", this.value);
    }
};

obj10.normalFunc();
obj10.arrowFunc();

console.log("---------------------------------------");


/*
----------------------------------------
10. 자주 쓰는 패턴
----------------------------------------

객체 메서드는 일반 함수로 작성하고
내부 콜백은 화살표 함수로 작성하면 편리하다.
*/

let counter = {
    num: 0,

    increase: function () {

        [1, 2, 3].forEach(() => {
            this.num++;
        });

    }
};

counter.increase();

console.log("counter:", counter);

/*
forEach 콜백을 화살표 함수로 작성했기 때문에

바깥 메서드 increase의 this를
그대로 사용한다.
*/


console.log("---------------------------------------");


/*
----------------------------------------
정리
----------------------------------------

1. 화살표 함수
- function 대신 => 사용
- 코드가 짧다
- 한 줄이면 return 생략 가능
- 자신만의 this가 없다

2. 일반 함수의 this
- 호출 방식에 따라 결정된다

obj.method() → this = obj
function()   → this = 전역 객체
call/apply   → this = 지정 객체

3. call / apply / bind
- this를 원하는 객체에 연결할 수 있다

4. 화살표 함수의 this
- 자신의 this가 없다
- 바깥 this를 그대로 사용한다


정리

일반 함수 this
→ 호출 방식에 따라 달라진다

화살표 함수 this
→ 바깥 this를 그대로 사용한다
*/



/*
----------------------------------------
Vue에서 this (참고)
----------------------------------------

Vue Options API에서

this → Vue 컴포넌트 객체

왜냐하면

Vue가 methods를 실행할 때
this를 Vue 컴포넌트 인스턴스에 연결(bind)하기 때문이다.

예
----------------------------------------------------------
*/

// export default {
// // data는 Vue 컴포넌트에서 사용하는
// //     "상태 데이터(변수)"를 정의
//   data() {
//     return {
//       count: 0
//     }
//   },

//   methods: {

//     increase() {

//       /*
//       increase()는 Vue가 실행하는 메서드이기 때문에
//       this는 Vue 컴포넌트를 가리킨다.

//       따라서

//       this.count

//       는

//       Vue 컴포넌트에 있는
//       data의 count 변수에 접근하는 것이다.
//       */

//       this.count++;
//     }
//   }
// }
// //콜백에서 화살표 함수를 쓰는 이유
// methods: {

//   increase() {

//     setTimeout(function () {

//       console.log(this);

//     }, 1000);

//   }

// }

// // 문제

// // setTimeout 안의 function은
// // 일반 함수로 호출된다

// // 그래서

// // this = window (또는 undefined)
// // 해결 방법
// methods: {

//   increase1() {

//     setTimeout(() => {

//       this.count++;


//         // 화살표 함수 this (바깥 메서드의 this사용)
//         // =
//         // increase 메서드의 this
//         // =
//         // Vue 컴포넌트

//     }, 1000);

//   }

// }



/*----------------------------------------------------------------------
이유

화살표 함수는
자신만의 this를 만들지 않는다.

따라서
바깥 메서드의 this를 그대로 사용한다.

즉

this = Vue 컴포넌트
Vue에서의 규칙 (중요)
methods → 일반 함수 사용
콜백 → 화살표 함수 사용


*/


