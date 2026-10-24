const fs = require("fs");

// const data = fs.readFileSync('asyncPromise.txt', 'utf-8')
// console.log(data)

// fs.readFile('asyncPromise.txt', 'utf-8', (err, data)=> {
//   if(err) console.log(err)
//     else console.log(data)
// })

(async () => {
  const data = await fs.promises.readFile("asyncPromise.txt", "utf-8");
  console.log(data)
})()
