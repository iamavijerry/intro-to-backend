const fs = require('fs');
// // const fs = require('fs/promises');
// // console.log(fs)

// // sync
// fs.writeFileSync('file1.txt', 'Heloo ye file 1 hai, joki sync code se banai hai.');

// // async - callback based
// fs.writeFile(
//   'asyncCallback.txt',

//   `hello, ye async code se banaya hai. simple fs.writeFile likha hai. 
//   fs.writeFile('asyncCallback.txt', 'hello, ye async code se banaya hai. simple fs.writeFile likha hai', (err) => {
//   if(err) console.log(err);
//   else console.log("File Created")
// });
// console.log("last Line of code.");`,
//   (err) => {
//     if (err) console.log(err);
//     else console.log("File Created")
//   });

// console.log("last Line of code.");


// // async - Promise based
// async function createFile() {
//   await fs.promises.writeFile('asyncPromise.txt',
//     `async - Promise based`
//   )
//   console.log("File Created")
// }

// createFile()
// console.log("last Line of code.");


//   append file
async function appendFiles() {
  try {
    await fs.promises.appendFile('asyncPromise.txt', '\nAppend something');
    console.log("Appended Successfully");
  } catch (error) {
    console.log(error);
  }
}
appendFiles();














