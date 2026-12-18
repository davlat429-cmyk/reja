//TASK K

let countVowels = function(d) {
    let vowels = ["a", "e", "i", "o", "u"];
    let count = 0;

    for(let i = 0; i < d.length; i++) { 
        let b = d[i]
        let c = vowels.indexOf(b,)
        if(c !== -1) {count++} }
    return count
}
let result = countVowels('olma')
console.log("natija", result)



// TASK F
// let findDoublers = function(a) {
// let word = a
//     for(let i = 0; i < a.length; i++){
//         let b = a[i]
//         let c = word.indexOf(b, i + 1)
//         if(c !== -1) {return true;}
//     }
//     return false;
// }

// let result = findDoublers('apple')
// console.log("natija", result)

// TASK D
// let checkConetent = function(a,b) {
    
//     if (a.length !== b.length)
//         {return false;}
//     let qoldiq = b;
//     for(let i = 0; i < a.length; i++) {
//         let c = a[i]
//         let d = qoldiq.indexOf(c)
//         if(d === -1) {return false;}
//         qoldiq = qoldiq.slice(0, d) + qoldiq.slice(d + 1);
//     }
//     return true;
// }
// let result = checkConetent("saman", "manas")
// console.log("natija",result)

//  function countLetter(letter, word){
//         let count = 0;

//         for (let i = 0; i < word.length; i++) {
//              if (word[i] === letter) {
//             count++;
//         }
//     }
//     return count;
// };


// TASK C 
// const moment = require("moment");
// class Shop {
//     static #menu = ["cola", "lagmon", "non"]
//     static #lagmon = 5
//     static #non = 9
//     static #cola = 7


//     constructor(product, quantity, time) {
//         this.product = product;
//         this.quantity = quantity;
//         this.time = time
//         this.time = moment().format("HH:mm:ss");
//     }
//     productLeft() {
//         console.log(`hozirda ${this.time} menyumizda ${Shop.#menu} bor,\n lagmon ${Shop.#lagmon} ta bor, \n non ${Shop.#non} ta bor, \n cola ${Shop.#cola}ta bor`)
//     }

//     buyProduct() {
//         if (this.product==="lagmon") {
//             Shop.#lagmon -= this.quantity
//             console.log(`siz sotib oldingiz ${this.quantity} ${this.product}. Hozir ${this.time} yana ${Shop.#lagmon} ${this.product} qoldi`)
//         } else if (this.product==="non") {
//             Shop.#non -= this.quantity
//             console.log(`siz sotib oldingiz ${this.quantity} ${this.product}. Hozir ${this.time} yana ${Shop.#non} ${this.product} qoldi`)
//         }
//     }
//     addProduct() {
//         if (this.product==="lagmon") {
//             Shop.#lagmon += this.quantity
//             console.log(`yana ${this.quantity} ${this.product} tayyor. endi ${Shop.#lagmon} lagmon bor`);
//         }
//     }
// }



// const shop = new Shop();
// const lagmon = new Shop("lagmon", 4, "");
// const non = new Shop("non",5,"");

// shop.productLeft();
// lagmon.buyProduct();
// lagmon.addProduct();
// non.buyProduct();







// TASK B -> raqam va harflar ichidan malumotni ajratish uchun



// function countDigits(aralash){
//         let count = 0;
//         let numbers = "0123456789";
//         for (let i = 0; i < aralash.length; i++) {
//              if (numbers.includes(aralash[i])) {
//             count++;
//         }
//     }
//     return count;
// };
// let result = countDigits("adsjnfdsja1asjkdf2akj3fns5ads6jk7") 
//     console.log("javob", result);



// A TASK  -> 2ta parametrning ichidan qidirish uchun

// console.log ("train task ishga tushdi!");

//    function countLetter(letter, word){
//         let count = 0;

//         for (let i = 0; i < word.length; i++) {
//              if (word[i] === letter) {
//             count++;
//         }
//     }
//     return count;
// };
// let result = countLetter("e", "engineer") 
//     console.log("javob", result);

// task tugadi


// console.log(" Unlimited memory");
// const list = [
//     "peace and concentration are the same thing", //0-20
//     "conflicts are the opposite of focus", // 20-30
//     "nothing works if you dont practice it", // 30-40
//     "every excuse you accept makes u weaker", // 40-50
//     "you are not a tree, change yourself", // 60
// ];


//SYNC FUNCTION


// function giveAdvice(a, callback) {
//     if(typeof a !== "number") callback("iltimos faqatgina raqam", null);
//     else if(a <= 20) callback(null, list[0]);
//     else if(a > 20 && a <= 30) callback(null, list[1]);
//     else if(a > 30 && a <= 40) callback(null, list[2]);
//     else if(a > 40 && a <= 50) callback(null, list[3]);
//     else if(a > 50 && a <= 60) callback(null, list[4]);
//     else {
//         setTimeout(function () {
//             callback(null, list[1]);
//         }, 5000); 
//           setInterval(function () {                  //set interval fqt callback uchun
//             callback(null, list[4]);
//         }, 1000); 
//     }
// }

// console.log('bu yerdan otdi 0');
// giveAdvice(70, (err, data) => {
//     if (err) console.log('ERROR:', err);
//     else {
//          console.log("javob:", data);
//     }
// });
// console.log('bu yerdanham 1');


// ASYNC FUNCZTION


// async function giveAdvice(a) {
//     if (typeof a !== "number") throw new Error("iltimos faqatgina raqam");
//     else if(a <= 20) return list[0];
//     else if(a > 20 && a <= 30) return list[1]; 
//     else if(a > 30 && a <= 40) return list[2];
//     else if(a > 40 && a <= 50) return list[3]; 
//     else if(a > 50 && a <= 60) return list[4];
//     else {
//         return new Promise((resolve, reject) => {
//             setTimeout(() => {
//                 resolve(list[4]);
//             }, 3000);  
//         });
//     }
// }   
        


// then/catch


// console.log('bu yerdan otdi 0');
// giveAdvice(25)
//     .then(data => {
//         console.log('javob:', data);
//     }).catch(err => {
//         console.log('ERROR', err)
//     });
// console.log('bu yerdanham 1');


// asyn/awai

// async function run() {
//     let javob = await giveAdvice(25);
//     console.log(javob);
//     javob = await giveAdvice(70);
//     console.log(javob);
//      javob = await giveAdvice(41);
//     console.log(javob);
// }
//  run();  




