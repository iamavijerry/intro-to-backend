const path = require('node:path');

// // console.log(path)

// // path.join()
let myPath = path.join('user', 'jerry', 'resume.js');
// console.log(myPath);

let myAbsolutePath = path.resolve('user', 'jerry', 'resume.js');
// console.log(myAbsolutePath);


// console.log(path.basename(myAbsolutePath)) //resume.js
// console.log(path.extname(myPath)) // .js
// console.log(path.dirname(myPath)) //user\jerry
// console.log(path.parse(myPath)) //full object form

// let pathObj = {
//   dir  : 'user\\jerry',
//   base : 'file.txt'
// }
// console.log(path.format(pathObj))

// console.log(path.isAbsolute(myPath)) //false
// console.log(path.isAbsolute(myAbsolutePath)) //true

// let path2 = 'user//jerry/../documents/resume.js';
// console.log(path.normalize(path2));

// const from = 'user/jerry'
// const to = 'user/jerry/falana/beta.js'
// console.log(path.relative(from , to))

//  Globle Objects
// console.log(__dirname);
// console.log(__filename);









