// datatypes

//premitive
   //* u can't loop over primitive data type variable
   //* immutable [ can't be modified after creation]

//? 1.1 -> Number 
//*                 [cotains both int and float] from - 2^53 to +2^53

// let a = 10
// let b=20

// console.log(a+b)
// console.log(typeof a)


//? 1.2 -> String
//*                 it is combination of character followed by ......
//                  ('single iverted comma') ("double inverted comma") or ("backticks")

// let name = 'Rishab'
// let name2 = "palak"
// let name3 = `RISHAB`
// let surname = 'Maurya'

// console.log(`MY NAME IS`, name)
// console.log(`MY NAME IS`, name2)
// console.log(`MY NAME IS`, name3)

// // ? tamplet litrats
// console.log(`my name is ${name} and surname is ${surname}`)

//? 1.3 -> Boolen
//                  where we have to give yes or no kind of reponse [True or False]

// let result = true
// console.log(typeof result)

//? 1.4 -> Null
//                  when we don't have any data to send / we use for acknowlegedment we don't have data

// let c = null
// console.log(typeof c)

//? 1.5 -> Undefines
//                  when you try to acess something that is not present there.



//? 1.6 -> Bigint
//                  it allows a store values beyond 2^53

// let phone = 93830238239571843898n
// console.log(phone)

//? 1.7 -> Symbol
//                  used to generte unique characters even from samr value/description



//Non-Primitive
   //* u can loop over non-primitive data type variable
   //* mutable [ can be modified after creation]

//? 2.1 -> Objects
//          It is a data Structure, that store data inKey:value Format
//? 2.2 -> Arrays      
//? 2.3 -> Function
//? 2.4 -> Set
//? 2.5 -> Date



// let laptop = {
//    brand: "HP",
//    "RAM":"8GB"
// }

// console.log(laptop)
// //? ADD
// laptop.price = 50000

// //? Update
// laptop.RAM = "16GB"

// delete laptop.brand

// console.log(laptop)

// ? Opretors
// * symbols used to perform opretion
// * why to perform opretion
// * to manipulate data

// ? Assingment Operator

// let d = 10


// ? Arithmetic operator(+,-,*,/,%,**,++,--)

// let f = 20
// console.log(d+f)
// console.log(d-f)
// console.log(d*f)
// console.log(d/f)
// console.log(d%f)//reminder
// console.log(d**f)//power
// console.log(++d)
// console.log(d++)



// ? Comperision Operator(>,<,==,===)
// * it will always return true or false

// let num1 = 20
// let num2 = 20

// console.log(num1>=num2)

// * loosly comparision operator'=='
// console.log(num1==num2)

// *strictly comperision opretor'==='
// console.log(num1===num2)

// ? Logical Operator

// *i will go to college, if there is o rainy day or holiday

// let daytype = 'sunny'
// let isholiday = true


// let project = true
// let attendece = 75
// console.log (daytype =='sunny' || isholiday==false)

// console.log(project == true && attendece>75)
// console.log("hello wold")
// console.log(!daytype == 'sunny')


// let z= 10
// let y = 20
// let x = 30

// console.log(z>y)


// ? bitwise Operator
// 14
// 6
   // 8 4 2 1

   // 0 1 1 0
// and
// or

// ?conditional statment

// let user = 18 
// if (user >= 18){
//    console.log("he can vote")
// }

// else {
//    console.log ("Not Able to vote")
// }

// ?Nested if else

// let a = 10;
// let b = 20;

// if (a > b) {
//     console.log("The largest number is:", a);
// } else {
//     console.log("The largest number is:", b);
// }

// ?for loop : itreative statement as per condition

// for (let i = 1; i <= 10; i++){
//    console.log(i)
// }

// for(let i = 1; i <=10; i++){
//    let result = 5 * i;
//    console.log(`5 X ${i} = ${result}`)
// }

// for (let i=10; i>=1; i--){
//    console.log(i)
// }

// for(let i=1; i<=20; i++){
//    if(i%2==0){
//    console.log(i)
//    }
// }

// for(let i=1; i<=20; i++){
//    if(i%2 !== 0){
//    console.log(i)
//    }
// }

// ?prime number 1 to 50

let num = 50;


for (let i = 2; i <= num; i++) {
    let isPrime = true;

    
    for (let j = 2; j * j <= i; j++) {
        if (i % j === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        console.log(i + " is a prime number");
    }
}

