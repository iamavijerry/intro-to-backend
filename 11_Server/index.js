const fs = require('node:fs');
const http = require('node:http');
const PORT = 8000 ;


const server = http.createServer((req, res) => {
  // console.log(req.method)
  // console.log(req.url)
  // console.log(req.headers)
  // console.log(req.headers.host)
  const date = new Date().toDateString() ;
; const msg = `New Request Recieved  DATE:${date}  URL:${req.url}\n`
  fs.appendFile('log.txt',msg, ()=> {
  })
  res.end('Hi my name is Avinash Jaryal')
});


server.listen(PORT, ()=> {
  console.log("Server Starts");
})
