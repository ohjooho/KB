const http = require('http');

let count = 0;

const server = http.createServer((req, res) => {
  count++;

  if (req.url === '/home') {
    res.end('HOME now ' + count);
  } else if (req.url === '/about') {
    for (let i = 0; i < 1000; i++) {
      for (let j = 0; j < 1000; j++) {
        for (let k=0; k<100; k++){
          console.log(`${i} ${j} ${k}`); // 이렇게 헤비한 작업 돌리는 서버는 노드랑 적합하지않음. 하나 처리될때까지 스탑
          // 동기처리이기떄문. 그래서 자바로 보통 서버를 만듦.
        }
      }
    }
    res.end('ABOUT now ' + count);
  } else {
    res.end('not found now ' + count);
  }
});

server.listen(3000, () => {
  console.log('http://localhost:3000 서버 실행 중');
});