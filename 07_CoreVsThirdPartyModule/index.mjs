import fs from 'node:fs';

fs.writeFile('example.js', 'console.log("Hello");', (err) => {
  if(err) console.log(err);
  else console.log('File Created Succesfully')
});

import express from 'express';

const server = express() 

server.get('/', (req,  res)=> {
  res.send(
    [
      {name : "Jay", age : 999999}
    ]
  )
})

server.listen(8000, ()=> {
  console.log('http://localhost:8000')
})