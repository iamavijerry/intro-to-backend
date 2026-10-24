const fs = require('fs');

fs.mkdir('alpha/beta/nodejs', {recursive : true}, (err)=> {
  console.log(err)
});


fs.readdir('alpha', {withFileTypes : true}, (err, folder)=> {
  if(err)console.log(err);
  else console.log(folder)
})

fs.rmdir('alpha', {recursive : true}, (err)=> {
  if(err)console.log(err)
});

fs.access('file1.txt', (err, data)=> {
  if(err) console.log(err);
  // else console.log(data)
})