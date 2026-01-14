// ? function without parameter and without return
let a = () => {
    console.log('Hello')
} 
// a()

// ? function with parameter and without return
let b = (fname) =>{
    console.log(`Hello ${fname}`)
}
// b('Dinga')

// ? function without parameter and with return


// !-----------------Special Behavior of Arrow function----------------------------

// todo :  1.If there is only one print statement then '{}' is optional
let a1 = () => console.log('hello')
// a1()


// todo :  2.If there is only one parameter statement then '()' is optional
let a2 = fname => {
    console.log(`hello ${fname}`)
}
// a2('DInga')


// todo :  3.If there is only Return value then '{}' and return Keyword is optional but if we remove both should be removed
let a3 = (a,b) => `${a} + ${b} = ${a+b}`

let sum = a3(10,20)
// console.log(sum)


// todo :  2.If there is no parameter then instead of writing () we can use _ 
let a4 = _ => {
    console.log(`hello`)
}
// a4()