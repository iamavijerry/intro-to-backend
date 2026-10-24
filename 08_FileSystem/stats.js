const fs = require('fs');

// const stats = fs.statSync('file1.txt')
console.log(stats)


fs.renameSync('file1.txt', "file11.txt");


// fs.mkdirSync('alpha')
fs.renameSync('alpha', 'beta')

fs.renameSync('file333.txt', 'beta/file333.txt')

fs.copyFileSync('readFile.js', 'beta/copyReadFile.js')


fs.cpSync('beta', 'copyBeta', {recursive : true})



























