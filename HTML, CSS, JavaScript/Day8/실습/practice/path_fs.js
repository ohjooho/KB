/*


Node.js path / fs 모듈 기본

이 파일에서는 다음 내용을 학습한다.

1. path 모듈
2. __dirname, __filename
3. 파일 목록 읽기
4. 파일 읽기 / 쓰기 / 추가 / 삭제
5. 디렉터리 생성 / 삭제

출처
Node.js Path 모듈
https://nodejs.org/api/path.html

Node.js FS 모듈
https://nodejs.org/api/fs.html


https://nodejs.org/en/learn/asynchronous-work/overview-of-blocking-vs-non-blocking
*/


/*
----------------------------------------
1. path 모듈
----------------------------------------

path 모듈은 파일 경로를 다룰 때 사용하는 Node.js 코어 모듈이다.

운영체제마다 경로 구분자가 다를 수 있기 때문에
문자열을 직접 이어 붙이기보다 path 모듈을 사용하는 것이 안전하다.
*/

// node: 는 Node.js 내장 모듈이라는 것을 명확하게 표시하는 접두어 (생략가능)
// const fs = require("fs");
// const path = require("path");
const path = require("node:path");
const fs = require("node:fs");

// =======================================================내 해석===========================================================
// 이해하기 쉽게 비교하자면 python에서 library import할 때
// import panda as pd / import numpy as np 이런식으로 받아왔었잖아
// import가 require인거고, const fs나 const path가 as pd 나 as np인거고
// node:path처럼 모듈 이름이 panda 나 numpy처럼 라이브러(패키지, 특정 기능을 수행하는 코드 번들) 이름으로 대비되는거지
// =========================================================================================================================


/*
----------------------------------------
2. 경로 관련 기본 변수
----------------------------------------

__dirname
현재 파일이 들어 있는 폴더 경로

__filename
현재 파일의 전체 경로

Node 문서에서는 path 모듈과 함께 이런 경로 값을 다루는 예제를 제공한다.
*/
console.log("현재 파일이 있는 폴더:", __dirname);
console.log("현재 파일의 전체 경로:", __filename);

// =======================================================내 해석===========================================================
// __dirname은 현재 쓰고 있는 파일(path_fs.js) 제외 폴더 경로가 나오는것이고
// /Users/jooho/Desktop/KB/Day8/실습/practice
// __filename은 현재쓰고 있는 파일 포함 경로가 나오는 것
// /Users/jooho/Desktop/KB/Day8/실습/practice/path_fs.js
// =========================================================================================================================


/*
----------------------------------------
3. path.join()
----------------------------------------

여러 경로 조각을 하나의 경로로 연결한다.

운영체제에 맞는 경로 구분자를 자동으로 사용한다.
*/
const fullPath = path.join("some", "work", "ex.txt");
console.log("join 결과:", fullPath);

// =======================================================내 해석===========================================================
// 세개 합치면 아무래도 some/work/ex.txt가 되겠지?
// 근데 궁금한 점은 그럼 디렉토리의 hierarchy는 어떻게 설정되는거지? 그냥 쓴 순서대로 그대로 나오는건가
// 강사님 답변 : 실제 디렉토리와는 관계없이 작성한 순서대로 경로만들어주는것. 즉, 존재하지 않는 경로를 만들어 낼 수도있다는의미
// gemini : 실제로 그 경로에 폴더가 있는지, 파일이 있는지는 전혀 신경 쓰지 않습니다.
// =========================================================================================================================

/*
----------------------------------------
4. path.dirname()
----------------------------------------

경로에서 폴더 경로만 추출한다.
*/
const dir = path.dirname(__filename);
console.log("dirname 결과:", dir);

// =======================================================내 해석===========================================================
// 원래 __filename이면 /Users/jooho/Desktop/KB/Day8/실습/practice/path_fs.js가 나와야하는데 여기서 파일이름제외하고
// /Users/jooho/Desktop/KB/Day8/실습/practice 이렇게 나온다는 것. 결국 __dirname과 같은 결과.
// =========================================================================================================================


/*
----------------------------------------
5. path.basename()
----------------------------------------

경로에서 파일 이름만 추출한다.
확장자를 제외하고 가져올 수도 있다.
*/
const fileName = path.basename(__filename);
const fileNameWithoutExt = path.basename(__filename, ".js");

console.log("파일 이름:", fileName);
console.log("확장자 제외 파일 이름:", fileNameWithoutExt);

// =======================================================내 해석===========================================================
// 별로 어려운건 없는듯 결과값만 보면
// 파일 이름: path_fs.js
// 확장자 제외 파일 이름: path_fs 아무래도 확장자를 지칭하는 용어가 ext인듯
// =========================================================================================================================


/*
----------------------------------------
6. path.extname()
----------------------------------------

파일의 확장자만 추출한다.
*/
const ext = path.extname(__filename);
console.log("확장자:", ext);


/*
----------------------------------------
7. path.parse()
----------------------------------------

경로를 객체 형태로 나누어 반환한다.

반환 객체 주요 속성
- root
- dir
- base
- ext
- name
*/
const parsedPath = path.parse(__filename);
console.log("parse 결과:", parsedPath);
console.log(parsedPath.root); // ex1

// =======================================================내 해석===========================================================
// 자 현재 __filename을 하면 이제 내 파일 이름 포함 디렉토리 주소가 나오겠지 
// 만약 그 디렉토리 주소를 const path = __dirname; 이렇게 받아오면 path안에 담긴 내용의 자료형은 문자열(String)이야
// /Users/jooho/Desktop/KB/Day8/실습/practice/path_fs.js 이렇게 저장이 되었을거란말이야. 
// 근데 그거를 문자열 말고 객체(object)로 받아오고싶으면, 위와같이 설정하면됨 (path.parse(__dirname))
// gemini : 굳이 객체로 받아오는 이유는 컴퓨터가 이해하기 쉬운 구조로 만들어서 우리가 편하게 쓰기 위함
// 안에는 디렉토리 하나하나의 이름을 따오는것이 아닌, root/dir/base/ext/name이렇게 나뉘어서 가지고 오는데, 각각을 설명하면
// root : 구분자(맥에서는 '/' 윈도우에서는 '\')
// dir : 디렉토리 주소 ('/Users/jooho/Desktop/KB/Day8/실습/practice')
// base : 현재 파일 이름 ('path_fs.js')
// ext : 현재 파일의 확장자 ('.js')
// name : 확장자를 제외한 현재 파일의 이름 ('path_fs')
// 그럼 받아온 객체에서 원하는 속성을 꺼내쓰고싶으면 parsedPath.root이런식으로 하면되겠지? -- ex1
// =========================================================================================================================


/*
----------------------------------------
8. fs 모듈
----------------------------------------

fs(File System) 모듈은 파일과 디렉터리를 다룰 때 사용하는 Node.js 코어 모듈이다.

Node 공식 문서 기준으로 fs 모듈은
- 동기 API
- 콜백 API
- Promise API
를 제공한다.
*/


/*
----------------------------------------
9. 현재 폴더 읽기 - readdirSync()
----------------------------------------

동기 방식
작업이 끝날 때까지 다음 코드가 기다린다.
*/
const fileListSync = fs.readdirSync("./");
// const fileListSync = fs.readdirSync("/Users/jooho/Desktop/KB"); -- ex1
console.log("현재 폴더 목록(readdirSync):", fileListSync);

// =======================================================내 해석===========================================================
// readdir = read directory 즉, 디렉토리를 읽고, 현재 디렉토리 내(./)에 있는 모든 파일 목록들을 가지고오라는거지 (객체형식)
// 궁금해서 ./ -> ../로 바꿔서 실행해봤는데 (상위폴더를 띄워줄까?) 안띄워주더라. 왜냐하면 노드를 돌리고 있는 (터미널에서)
// 위치가 현재 practice이기 때문에 상위폴더는 안먹는거인듯. 그래서 ./를 /Users/jooho/Desktop/KB 로 바꿔주니, KB폴더 내의
// 항목들이 잘 떠지는 것을 확인했다. -- ex1
// =========================================================================================================================

/*
----------------------------------------
10. 현재 폴더 읽기 - readdir()
----------------------------------------

비동기 방식
작업을 요청하고 나중에 콜백 함수로 결과를 받는다.
*/
fs.readdir("./", (err, files) => {
    if (err) {
        return console.error("readdir 에러:", err);
    }

    console.log("현재 폴더 목록(readdir):", files);
});

// =======================================================내 해석===========================================================
// 일단 먼저 코드를 해체분석해보면, fs모듈에서 readdir(read directory, 비동기)를 사용할거고, 현재 디렉토리 (./)의 파일들을
// 확인할건데, 다 확인한 후에 콜백함수를 실행할거다. ((err, files) => {}) 이 콜백함수의 내용은, 만약 에러가 뜨면 (if(err), 
// err=true면) readdir 에러: 에러내용 을 띄우고 (return console.error("readdir에러:", err)) 에러가 안뜨면 현재 폴더 목록을
// 띄우자는거다. (console.log("현재폴더목록(readdir):", files)) 아무래도 비동기방식이기때문에 얘가 돌아가는동안 다른 코드들
// 을 먼저 돌리고 있어도 상관없기때문에, 노드를 실행한 터미널창을 보면, 원래같으면 9번 readdirSync바로 뒤에 결과값이 나와야
// 하지만, 얘가 돌아가는동안 다른 코드들이 먼저 돌아와서 약간 뒤에 결과값이 나온것을 확인할 수 있다.
// 1. 근데 궁금증이 들었던것은 (err, files) 가 아니라 (files, err)는 왜 안될까?
// - gemini : 이거는 코드랑 관련된게 아니라, node.js가 에러우선콜백(error-first callback)을 따르기 때문. 그냥 약속~
// 2. 그리고 에러가 있으면 err에 에러 정보가 담기고, 에러가 없으면 그냥 Null값. Null이나 undefined는 false로 취급되고, 그 외의
// 여러 정보들(객체)가 담겨있으면 true로 취급됨
// =========================================================================================================================

/*
----------------------------------------
11. 파일 읽기 - readFileSync()
----------------------------------------

동기 방식으로 파일 전체를 읽는다.

주의
example.txt 파일이 현재 폴더에 있어야 한다.
없으면 에러가 발생한다.
*/
if (fs.existsSync("./example.txt")) {
    const data1 = fs.readFileSync("./example.txt", "utf8");
    console.log("readFileSync 결과:");
    console.log(data1);
} else {
    console.log("example.txt 파일이 없어서 readFileSync 예제를 건너뜁니다.");
}

// =======================================================내 해석===========================================================
/*
코드 해체분석을 먼저 해보면, if(fs.existsSync("./example.txt")) 는 fs모듈 중에서 파일이 해당 경로에 파일이 있는지 없는지
확인을 해보는 것. ./니까 현재 존재하는 practice폴더 내부에 example.txt라는 텍스트 파일이 있는지 없는지 확인할건데 (수업중
에 없어서 오류나서 강사님이 텍스트 파일 전달해 주셨었지) 아무래도 있는지 없는지에 대한 결과값은 boolean으로 반환되겠지.
그래서 If(true)면, const data1 = fs.readFileSync("./example.txt", "utf8")로 해당 텍스트 파일을 data1이라는 변수 내부에 저장
할거야. 이때 형식은 문자열(string)일거고, 컴퓨터가 못읽는 언어일 수 있으니, Utf8까지 알려주고. 그다음 true라는 것은, 파일의
존재를 성공적으로 확인했다는 것이니, console.log("readFileSync 결과: ") console.log(data1) 을 통해서 해당 텍스트 파일 내부의
내용을 출력하는거야. 없으면 없다고 띄워주고 (else)
Node.js is an open-source, cross-platform JavaScript runtime environment.
Node.js는 Chrome v8 JavaScript 엔진으로 빌드된 JavaScript 런타임입니다.
이런 내용이 들어있었네. 그리고 얘는 sync가 붙어있으니까 얘가 돌아갈떄까지 다른 코드들은 스탑하는 동기방식.
1. 얘는 왜 콜백함수 안쓸까? 얘도 파일권한문제, 읽기 중 오류 등 에러가 생길수도 있잖아
- try catch방식을 쓴다. 그래서 에러가 생기는거를 생각한 코드는 아래와 같다.
const fs = require('node:fs');

// 1. 일단 파일이 있는지 가볍게 체크
if (fs.existsSync("./example.txt")) {
    try {
        // 2. 실제로 읽기를 시도 (문제가 생기면 catch로 튕겨나감)
        const data1 = fs.readFileSync("./example.txt", "utf8");
        console.log("readFileSync 결과:");
        console.log(data1);
    } catch (err) {
        // 3. 존재는 하지만 읽을 수 없는 경우 (권한 부족, 파일 손상 등) 처리
        console.error("파일은 있는데 읽는 중에 문제가 생겼어요:", err.message);
        //여기서 err.message는 왜 에러가 났는지 딱 한줄 설명만 있고, err라고 하면 에러와 관련된 모든 정보 담김.
    }
} else {
    // 4. 아예 파일이 없는 경우
    console.log("example.txt 파일이 없어서 작업을 건너뜁니다.");
}

*/
// =========================================================================================================================


/*
----------------------------------------
12. 파일 읽기 - readFile()
----------------------------------------

비동기 방식으로 파일 전체를 읽는다.
콜백 함수의 첫 번째 매개변수는 에러 객체,
두 번째 매개변수는 읽은 데이터이다.
*/
if (fs.existsSync("./example.txt")) {
    fs.readFile("./example.txt", "utf8", (err, data) => {
        if (err) {
            return console.error("readFile 에러:", err);
        }

        console.log("readFile 결과:");
        console.log(data);
    });
} else {
    console.log("example.txt 파일이 없어서 readFile 예제를 건너뜁니다.");
}

// =======================================================내 해석===========================================================
/*
코드 분석을 해보자면 위에서의 진행내용은 앞에거와 유사해. 일단 해당 텍스트파일이 디렉토리내에 있는지 없는지 확인하고, 만약
있다면 텍스트파일을 읽어. 그다음 에러가 있는 경우와 없는 경우를 나누는데, 에러가 있으면, 에러를 띄우고, 없으면 콘솔로 텍스트
내용을 뽑는거야. 만약 파일 자체가 없다면 파일 없다고 띄우고. 얘는 비동기방식이니까 원래같으면 앞의 11번 예제 바로 뒤에 결과값
이 나와야 하는데 조금 밑에 결과가 뜬거를 터미널창에서 확인 가능.
*/
// =========================================================================================================================

/*
----------------------------------------
13. 파일 쓰기 - writeFileSync()
----------------------------------------

동기 방식으로 파일에 내용을 저장한다.
파일이 없으면 새로 만들고,
파일이 있으면 기본적으로 덮어쓴다.
*/
const text1 = "Node.js 파일 쓰기 예제입니다.\n";
fs.writeFileSync("./text-1.txt", text1, "utf8");
console.log("text-1.txt 저장 완료");


/*
----------------------------------------
14. 파일 존재 확인 - existsSync()
----------------------------------------

파일이나 폴더가 존재하는지 확인한다.
*/
if (fs.existsSync("./text-1.txt")) {
    console.log("text-1.txt 파일이 존재합니다.");
} else {
    console.log("text-1.txt 파일이 없습니다.");
}


/*
----------------------------------------
15. 파일 쓰기 - writeFile()
----------------------------------------

비동기 방식으로 파일에 내용을 저장한다.
*/
fs.writeFile("./text-2.txt", "비동기 파일 쓰기 예제입니다.\n", "utf8", (err) => {
    if (err) {
        return console.error("writeFile 에러:", err);
    }

    console.log("text-2.txt 저장 완료");
});


/*
----------------------------------------
16. 파일 내용 추가 - appendFile()
----------------------------------------

기존 파일 끝에 내용을 추가한다.
*/
fs.appendFile("./text-2.txt", "새로운 내용을 추가합니다.\n", "utf8", (err) => {
    if (err) {
        return console.error("appendFile 에러:", err);
    }

    console.log("text-2.txt에 내용 추가 완료");
});

// =======================================================내 해석===========================================================
/*
15, 16번을 같이볼건데, 일단 이거 두개는 어렵지않아. fs.writefile은 비동기방식으로 파일 만드는거고, fs.appendFile은 이미 있는
파일 뒤에다가 내용 추가하는거라고 생각하면됨. fs.writeFile("파일 이름", "내용". "utf8") appendFIle은 만약 파일이 없으면 임의
대로 파일을 생성하고 그 파일에 내용을 추가함.
그런데 이거는 내가 돌리면서 실제로 경험한건데, 아무래도 이 두개 전부다 비동기방식으로 돌아가는거기때문에 둘중에 뭐가 무조건
먼저 돌아간다 이건 아닌거같아. 그리고 writeFile은 만약 같은 이름의 파일이 이미 존재한다면, 그 파일의 내용을 삭제하고 내가 넣
고자 하는 내용으로 대체함 (overwrite, 덮어쓰기)
*/
// =========================================================================================================================

/*
----------------------------------------
17. 파일 내용 추가 - writeFileSync + flag: 'a'
----------------------------------------

append 모드로 파일 끝에 내용을 추가할 수도 있다.
*/
const content = "\n------------------------------\n추가 기록 예제\n------------------------------\n";
fs.writeFileSync("./text-1.txt", content, { encoding: "utf8", flag: "a" });
console.log("text-1.txt에 추가 기록 완료");

// =======================================================내 해석===========================================================
/*
이거는 다 똑같은데, flag:"a"를 유의해서 보면 될것같음. 아무래도 writeFile는 이미 같은 이름의 파일이 존재할 시 내용을 삭제하고
넣고자 하는 내용으로 덮어쓰는 overwrite기능 때문에 조금 위험할 수 있는데, fs.writerFileSync(~, flag:"a")는 파일이 있으면 끝부
분에 내용을 추가하고, 없으면 새로 만드는 기능임. 그러므로 원하지 않는 덮어쓰기로 인해 필요한 내용을 날릴 위험이 없어짐. 덕분에
appendFile을 따로 쓰지 않고도 writeFileSync하나로 추가 기록까지 사용할 수 있음. 동기방식.
*/
// =========================================================================================================================


/*
----------------------------------------
18. 파일 삭제 - unlinkSync()
----------------------------------------

동기 방식으로 파일을 삭제한다.
파일이 없을 수 있으므로 존재 여부를 먼저 확인한다.
*/
if (fs.existsSync("./delete-me-sync.txt")) {
    fs.unlinkSync("./delete-me-sync.txt");
    console.log("delete-me-sync.txt 삭제 완료");
} else {
    console.log("delete-me-sync.txt 파일이 없어 삭제 예제를 건너뜁니다.");
}


/*
삭제 예제를 위해 파일 하나 생성
*/
fs.writeFileSync("./delete-me-sync.txt", "삭제할 파일", "utf8");
console.log("delete-me-sync.txt 생성 완료");

if (fs.existsSync("./delete-me-sync.txt")) {
    fs.unlinkSync("./delete-me-sync.txt");
    console.log("delete-me-sync.txt 삭제 완료");
}


/*
----------------------------------------
19. 파일 삭제 - unlink()
----------------------------------------

비동기 방식으로 파일을 삭제한다.
*/
fs.writeFileSync("./delete-me-async.txt", "비동기 삭제 파일", "utf8");

if (fs.existsSync("./delete-me-async.txt")) {
    fs.unlink("./delete-me-async.txt", (err) => { //Unlink한다음에 익명함수 실행해라. 콘솔 띄우는 용. 이거 없으면 됐는지 안됐는지 가시적으로 확인이 안되니까
        if (err) {
            return console.error("unlink 에러:", err);
        }

        console.log("delete-me-async.txt 삭제 완료");
    });
} else {
    console.log("delete-me-async.txt 파일이 없습니다.");
}


/*
----------------------------------------
20. 디렉터리 생성 - mkdir() - 비동기
----------------------------------------

폴더를 만든다.
폴더가 이미 존재하면 에러가 날 수 있으므로 먼저 확인하는 습관이 좋다.
*/
if (fs.existsSync("./test")) {
    console.log("test 폴더가 이미 존재합니다.");
} else {
    fs.mkdir("./test", (err) => {
        if (err) {
            return console.error("mkdir 에러:", err);
        }

        console.log("test 폴더 생성 완료");
    });
}


/*
----------------------------------------
21. 중첩 디렉터리 생성 - mkdir({ recursive: true })
----------------------------------------

중간 폴더가 없어도 한 번에 생성할 수 있다.
*/
if (fs.existsSync("./test2/test3/test4")) {
    console.log("test2/test3/test4 폴더가 이미 존재합니다.");
} else {
    fs.mkdir("./test2/test3/test4", { recursive: true }, (err) => {
        if (err) {
            return console.error("recursive mkdir 에러:", err);
        }

        console.log("test2/test3/test4 폴더 생성 완료");
    });
}

// =======================================================내 해석===========================================================
/*
사실 { recursive: true } 옵션을 쓰면, if (fs.existsSync) 체크를 생략해도 에러가 나지 않음. 보통 mkdir은 이미 폴더가 존재하면
이미 있다고 에러띄움. 그러나 recursive:true를 사용하면 이미 있어도 넘어가고 다음걸 만듦. 그래서 코드를 아래와 같이 작성해도
무방함.

// 이미 있어도 에러 안 나고, 없으면 하위까지 싹 다 만듭니다.
fs.mkdir("./test2/test3/test4", { recursive: true }, (err) => {
    if (err) return console.error(err);
    console.log("폴더 준비 완료!");
});
*/
// =========================================================================================================================

/*
----------------------------------------
22. 디렉터리 삭제 - rmdir()
----------------------------------------

빈 폴더를 삭제할 때 사용한다.

mkdir이 비동기여서 실행시점에 폴더가 생성되지 않았을수 있다 
그래서 24 번처럼 해결 
*/
if (fs.existsSync("./test")) {
    fs.rmdir("./test", (err) => {
        if (err) {
            return console.error("rmdir 에러:", err);
        }

        console.log("test 폴더 삭제 완료");
    });
} else {
    console.log("test 폴더가 없어 삭제 예제를 건너뜁니다.");
}

/*
----------------------------------------
23. 디렉터리 삭제 - rm()
----------------------------------------

recursive 옵션을 사용하면 하위 폴더까지 함께 삭제할 수 있다.
*/
if (fs.existsSync("./test2")) {
    fs.rm("./test2", { recursive: true, force: true }, (err) => {
        if (err) {
            return console.error("rm 에러:", err);
        }

        console.log("test2 폴더와 하위 폴더 삭제 완료");
    });
} else {
    console.log("test2 폴더가 없어 rm 예제를 건너뜁니다.");
}



const fsp = require("node:fs/promises");




/*
--------------------------------------------------
 Blocking (블로킹)
--------------------------------------------------

현재 작업이 끝날 때까지 다음 코드가 실행되지 않는 방식

즉 프로그램이 "기다리는 상태"

특징
- 코드 실행 순서 보장
- 다음 작업이 대기 상태
- 이벤트 루프가 멈출 수 있음

Node.js에서는 주로 Sync API가 Blocking 방식이다.
*/


/*
예시: Blocking 코드
*/

// const fs = require("node:fs"); 위에서 이미 선언해놓음

// 파일 읽기 (Blocking)
const data = fs.readFileSync("example.txt", "utf8");

console.log("파일 내용:", data);
console.log("다음 코드 실행");

/*
실행 흐름

1. 파일 읽기 시작
2. 파일 읽기 완료될 때까지 대기
3. console.log 실행
4. 다음 코드 실행
*/


/*
--------------------------------------------------
 Non-Blocking (논블로킹)
--------------------------------------------------

작업을 요청만 하고 다음 코드가 바로 실행되는 방식

결과는 나중에 Callback / Promise로 처리한다.

특징
- 프로그램이 멈추지 않는다
- 여러 작업을 동시에 처리 가능
- Node.js 서버에서 중요
*/


/*
예시: Non-Blocking 코드
*/

fs.readFile("example.txt", "utf8", (err, data) => {

    if (err) {
        console.error(err);
        return;
    }

    console.log("파일 내용:", data);

});

console.log("다음 코드 실행");

/*
실행 흐름

1. 파일 읽기 요청
2. 다음 코드 먼저 실행
3. 파일 읽기 완료
4. 콜백 함수 실행
*/


/*
--------------------------------------------------
3. Sync vs Async
--------------------------------------------------

Sync (동기)
- 작업이 끝날 때까지 기다림
- Blocking 방식

Async (비동기)
- 작업 요청 후 다음 코드 실행
- Non-Blocking 방식


Blocking  → Sync API (예: readFileSync)
NonBlocking → Async API (예: readFile)
*/




/*
----------------------------------------
24. Promise API + async/await 예제
----------------------------------------
*/
async function run() {
    try {
        await fsp.mkdir("./test-async", { recursive: true });
        console.log("test-async 폴더 생성 완료");

        await fsp.rmdir("./test-async");
        console.log("test-async 폴더 삭제 완료");

        await fsp.mkdir("./test2-async/test3/test4", { recursive: true });
        console.log("test2-async/test3/test4 폴더 생성 완료");

        await fsp.rm("./test2-async", { recursive: true, force: true });
        console.log("test2-async 폴더와 하위 폴더 삭제 완료");
    } catch (err) {
        console.error("에러:", err);
    }
}

run();



/*
----------------------------------------
정리
----------------------------------------

1. path 모듈
- 경로를 안전하게 다룰 때 사용
- join, dirname, basename, extname, parse

2. fs 모듈
- 파일과 폴더를 다룰 때 사용
- 동기 / 비동기 / Promise 방식 제공

3. 파일 작업
- readdirSync, readdir
- readFileSync, readFile
- writeFileSync, writeFile
- appendFile
- unlinkSync, unlink

4. 디렉터리 작업
- mkdir
- rmdir
- rm


*/


/*
ES Module(import)로 변경할 때

1. package.json
"type": "module"

2. require -> import
import path from "node:path";
import fs from "node:fs";

3. __dirname, __filename 직접 생성
import { fileURLToPath } from "node:url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
*/