const path = require('node:path');

// ---------- path.join() ----------
// Multiple segments ko jodkar ek RELATIVE path banata hai
// Output: 'user\jerry\resume.js' (Windows) / 'user/jerry/resume.js' (Linux/Mac)
let myPath = path.join('user', 'jerry', 'resume.js');
console.log(myPath);

// ---------- path.resolve() ----------
// Segments ko current working directory ke saath resolve karke ABSOLUTE path banata hai
// Output: 'C:\your\cwd\user\jerry\resume.js' jaisa kuch
let myAbsolutePath = path.resolve('user', 'jerry', 'resume.js');
console.log(myAbsolutePath);

// ---------- path.basename() ----------
// Path ka LAST part (file/folder name) deta hai
console.log(path.basename(myAbsolutePath))   // 'resume.js'

// ---------- path.extname() ----------
// File ka extension (dot ke saath) deta hai
console.log(path.extname(myPath))            // '.js'

// ---------- path.dirname() ----------
// Path ka parent directory portion deta hai (last part hata kar)
console.log(path.dirname(myPath))            // 'user\jerry'

// ---------- path.parse() ----------
// Path ko object mein todta hai: { root, dir, base, ext, name }
console.log(path.parse(myPath))              // full object form

// ---------- path.format() ----------
// parse() ka ULTA — object se path string banata hai
// Agar 'ext' nahi diya to 'base' se le lega; 'dir' + 'base' = final path
let pathObj = {
  dir  : 'user\\jerry',
  base : 'file.txt'
}
console.log(path.format(pathObj))            // 'user\jerry\file.txt'

// ---------- path.isAbsolute() ----------
// Batata hai path absolute hai ya relative (true/false)
console.log(path.isAbsolute(myPath))         // false (relative)
console.log(path.isAbsolute(myAbsolutePath)) // true  (absolute)

// ---------- path.normalize() ----------
// Extra slashes, '..' (parent), aur '.' (current) ko clean karke saaf path deta hai
// '..' ek step PEECHE jaata hai
let path2 = 'user//jerry/../documents/resume.js';
console.log(path.normalize(path2));          // 'user\documents\resume.js'

// ---------- path.relative() ----------
// 'from' se 'to' tak pahunchne ka RELATIVE rasta deta hai
// Agar 'to' 'from' ke andar hai to simple forward path milega
const from = 'user/jerry'
const to = 'user/jerry/falana/beta.js'
console.log(path.relative(from, to))         // 'falana\beta.js'

// ---------- Global Objects (Node.js ke built-in) ----------
// __dirname  = current file ka DIRECTORY path (absolute)
// __filename = current file ka FULL path with file name (absolute)
// Ye dono CommonJS mein available hote hain (ES modules mein nahi)
console.log(__dirname);
console.log(__filename);








// const path = require('node:path');


// const newPath = path.join('countries', 'states', 'district', 'block', 'panchayat', 'voters.js')
// const newAbsPath = path.resolve('countries', 'states', 'district', 'block', 'panchayat', 'voters.xlsx')

// console.log(newPath);
// console.log(newAbsPath);


// console.log(path.basename(newPath))  // last wala item folder ya file jo bhi ho

// console.log(path.extname(newPath)); 
// console.log(path.extname(newAbsPath)) 
// console.log(path.dirname(newAbsPath)) 
// console.log(path.parse(newAbsPath)) 



