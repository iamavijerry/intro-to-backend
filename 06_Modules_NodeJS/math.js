function sum(a, b) {
  return a + b;
}


function sub() {
  return a - b;
}

// // module.exports = sum ; 
// // module.exports = sub ; 
// //  ye sum ko override kar dega and sub ko hi export karega dono ko nahi, 
// // isse bachne ke liye object form me export karo.


// ye common js ka tarika hai
// module.exports = {
//   sum, 
//   sub,
// }

// ye common js ka tarika hai
exports.summ =(a, b) => a + b ;
exports.summ = sum ;
exports.subb =(a, b) => a - b ;


