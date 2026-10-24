const fs = require('fs');


console.log("first");
console.log("Second");


// synchromous (blocking)
// console.log(fs.readFileSync('hello.txt', 'utf-8'));


// asynchromous (Non-Blocking)
fs.readFile('hello.txt', 'utf-8', (err, data) => {
  if(err) console.log(err);
  else console.log(data);
});

console.log("3rd");
console.log("4rth");












