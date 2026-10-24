// // ✅ let, var, const
// // ✅ normal naming words v/s built in keywords
// // ✅ datatypes
// // ✅ primitive vs reference type
// // ✅ operators (Logical OR, AND, NOT)
// // ✅truthy, falsy
// // ✅ Optional Chaining & Nullish coalecing
// // ✅ conditionals
// // ✅ loops
// // ✅ Functions
// // ✅ parameters & arguments
// // ✅ array (push, pop, shift, unshift, map, filter)
// // ✅ object
// // ✅ string
// // ✅ sync async (async await)
// // ✅ spread & rest operator
// // ✅ destructuring

// ✅ let, var, const
// let, var, const  - variable
// data store karne ke liye variable role me aata hai
// datavase - rahul le profile ka data

let profileName ; // variable decalaration
profileName = "Jerry" ; // initialization

profileName = "Bohemia";
console.log(profileName);

var pname = "Jerry Jerru";
console.log(pname);

const P_NAME = "Jerry Bhai";
console.log(P_NAME);

const PI = 3.1415 ;
console.log(PI);

console.log(somthing);  //undefind in var before decalaration & initialization
var somthing;


console.log(somthing);  //error in let
let somthing;

console.log(alpha); //error in let
let alpha = 2;

console.log(alphaa); //undefind in var before decalaration & initialization
var alphaa = 4 ;

var abcd = 5;
var abcd = 6;
console.log(abcd); // output - 6

let bohe = 897
let bohe = 67;  // Error - can't re-decalare 'let'
console.log(bohe);

// let me re-decalaration nahi hota hai na hi kar sakte hai , let hoist nahi hota hai
// 'var' me re-decalare kar sakte hai, var me hoist hota hai,
// 'const'  me re-decalre nahi kar rakte hai, aur initialization bhi nhai kar sakte hai.


// ✅normal naming words v/s built in
// let, var, const, for, function, map, while, do, if, else

// ✅ datatypes
// Primitive
//  null, number, string, undefined,
console.log(typeof "Kkk");
console.log(typeof "2323");
console.log(typeof 15564 );
console.log(typeof 1.123);
console.log(typeof null);
console.log(typeof undefined);
console.log(typeof NaN);
console.log(typeof true);
console.log(typeof false);
console.log(typeof (4545));
//
// Non Primitive
// Object

function greet() {
  console.log("Namste ji ");
}
console.log(typeof {});
console.log(typeof greet);
console.log(typeof []);

let x = 6;
let u = x;

console.log(x, u);
u = 56 ;
console.log(u);

let arr11 = [21,3,5,67,9];
let arr22 = arr11 ;
console.log(arr11, arr22);

arr22.push(10)
console.log(arr11, arr22);

//  ✅ operators (Logical OR, AND, NOT)

console.log(5 + 6);
console.log(true && true);
console.log(true && false);
console.log(!true)
console.log("=======================")
console.log(true || true);
console.log(true || false);

console.log("=======================")

console.log(false && false)
console.log(false && true)
console.log(!false )

console.log("=======================")

console.log(1 && true);
console.log(1 && false);
console.log(0 && true);
console.log(0 && false);

let xx = 10;
let yy = 20;
let zz = 30;

if(xx < yy && yy < zz) {
  console.log("sahi baat hai ");
}


// ✅truthy, falsy
// falsy  : 0 , -0, +0, 0n, false, !true, NaN, null, undefined. ''

if(!0) {
  console.log("True statement hai");
} else {
  console.log("False statement hai");
}


// ✅ Optional Chaining & Nullish coalecing
let my
  = {
  name: "Jerry",
  age: 2000,
  city: "Chamba"
}
console.log(my?.name); //Optional chaining

let dataValue = "Jerry is God"

let p_name = dataValue ?? 'Unknown User';
console.log(p_name);


// ✅ conditionals

// if, else, elseif
if(true){
  console.log("Hello 1")
} else {
  console.log("Hello 2")
}
let ages = 7 ;
if(ages >= 18) {
  console.log("Drive kar sakte ho ");
} else {
  console.log("Drive nahi kar sakte ho")
}

let marks = 9;

if (marks >= 90) {
  console.log("A Grade");
} else if (marks >= 80) {
  console.log("B Grade");
} else if (marks >= 70) {
  console.log("C Grade");
} else if (marks >= 60) {
  console.log("D Grade");
} else {
  console.log("Fail ho ap !")
}


// ✅ loops
for(let i = 10; i >= 1; i--){
console.log(i);
}

let i = 1
while (i <= 20) {
  console.log(`2 x ${i} = ${i*2}`)
  i++;
}



// ✅ Functions
// function is nothing but machine
// ✅ parameters & arguments
function table(count) {
  let i = 1
  while (i <= 10) {
    console.log(`${count} x ${i} = ${i * count}`)
    i++;
  }
  return;
}
table(3)
table(4)

// function decalaration
function printTable() {

}

// function expression
let printTable = function () {

}

//fat arrow function
let printTable = () => {

}



// ✅ array (push, pop, shift, unshift, map, filter)

let numArr = [9, 6, 7, 44]
console.log(numArr)
numArr.push(90)
console.log(numArr)
numArr.pop()
console.log(numArr)
numArr.unshift(5)
console.log(numArr)
numArr.shift()
console.log(numArr)

let arr = [1, 4, 6, 7, 3, 6];
let result = arr.map((item, index, array) => {
  return item * item
})
console.log(result)

let output = arr.filter((e) => {
  return e % 2 === 0;
})

console.log(output)



// ✅ object
let obj1 = {
  name : "Jerry",
  age : 9999999999,
  city : "Chamba",
  state : "HP"
}
console.log(obj1.name)
console.log(obj1["name"])
console.log(obj1["city"])


// ✅ string
let str = 'Hello kese ho bhai';
let str2 = "Hello bhai 2" ;
let str3 = `Hello bhai 3 ${str2}` ;

console.log(str)
console.log(str2)
console.log(str3)
console.log(str.charAt(0))
console.log(str.toLowerCase())
console.log(str.toUpperCase())


// ✅ sync async (async await)

console.log('1st Line')
console.log('2nd Line')
console.log('3rd Line')
console.log('4th Line')

// async programming : multiple task ek sath run kar paye
console.log('1st Line');
setTimeout(() => {
  console.log('2nd Line');
}, 3000);
console.log('3rd Line');
// jab bhi datebase se kuch data fetch karoge... ya server ko request karoge to data aane me ya responce aane me time lagega... kitna time lagega nahi pta


// Static UI rum kar jayega, Dynamic UI joki data pe dependent hai vo wait karega data aane ka, tab tak loading dikhayega.

// kuchh line of code fata fat run kar jayega... ham wait karwayege

// Promise
// resolve, reject
async function fetchData() {
  const data = await fetch('https//jsonplaceholder.typicode.com/posts');
  console.log(data)
}



// ✅ spread & rest operator
let arr1 = [32,5,6,2,3,45,] ;
console.log(...arr1);
let arr2 = arr1 ;
let arr3 = [...arr1];
console.log(arr2)
arr3.push(10)
console.log(arr3)


function printArr(...arr) {
  let sum = 0;
  arr.map((e)=> {
    sum += e
  })
  console.log(arr)
  console.log(...arr)
  console.log(sum)
}
printArr(1,3,5,7,8,5,4,4)

// ✅ destructuring

let obj = {
  name : "Jerry",
  age : 888989989
}

let {name, age } = obj
console.log(name, age);

let arrUsers = ["Jerry", "manu", "rohit"]
console.log(arrUsers[0], arrUsers[1], arrUsers[2]);

let [a, b, c] = arrUsers;
console.log(a, b, c)