
// //todo: function without parameter
// function Demo(){
//     console.log(`This is 1st Line`)
// }
// // Demo();


// //todo: function with parameter
// function fun(fnm){
//     console.log(`Hello ${fnm}`)
// }
// // fun("Dinga")


// //todo: print even numbers in range
// function evenNumb(x,y){
//     for (let i=x; i<=y; i++){
//         if (i%2==0){
//             console.log(i)
//         }
//     }
// }
// evenNumb(10,20);

// //todo function to add two numbers
// function add(x,y){
//     if (typeof(x)==="number" && typeof(y)==="number"){
//         console.log(`${x} + ${y} = ${x+y}`)
//     }
//     else{
//         console.error("Invalid option")
//     }
// }

// // add(100,200) //100 + 200 = 300
// // add("Dinga",200) //Invalid option

// //todo Changing of default value of parameter
// function text(a=null){
//     console.log(a)
// }
// // text(100)//100
// // text()//null

// function funny(a,b,c=420){  
//     let b='is'              //! if we give let or const then it will give error 
//     console.log(a,b,c)
// }
// // funny("Dinga")//Dinga is 420

// //todo function with return statement
// function fun(){
//     a=100
//     console.log(a)
//     return a
// }
// let x=fun()
// console.log(x) // If we dont add return value it will come undefined because there is no return statement in function
//* 100 100

//todo function with return value and paramater

// function oddeven(num){
//     return num%2==0? `${num} is Even` : `${num} is odd`
// }
// oddeven(30)

//!      Types of functions
//? -->  General Functions      function function_name(para){}
//? -->  Arrow Functions        let var_name = (para) =>{}
//? -->  Annanymus Functions    let var_name = function (para){}
//? -->  SelfInvoke Functions
//? -->  Callback Functions
//? -->  Higher Functions

//todo:- callback Function
// function num(){
//     return 500
// }
// function add(a,b){
//     return a+b
// }
// let res = add(100,num())
// console.log(res)

//todo:- Higherorder Function
function add(a,b){
    console.log(a+b())
}
add(10, () => {
    return 100
})