// ?Arrays

// let arr=[10 , 'dinga' , 10.5 , true , {} , ()=>{} ]
// console.log(arr)
// //* (6) [10, 'dinga', 10.5, true, {…}, ƒ]

// //! Adding the values
// arr[7]='hello'
// console.log(arr)
// //* (8) [10, 'dinga', 10.5, true, {…}, ƒ, empty, 'hello']

// //! Deleting the values
// delete arr[5]
// console.log(arr)
// //* (8) [10, 'dinga', 10.5, true, {…}, empty × 2, 'hello']

// //! updating the array
// arr[2]=9.0
// console.log(arr)
// //* (8) [10, 'dinga', 9, true, {…}, empty × 2, 'hello']

//? Array Methods

//! Push()
// let arr = [10 , 20 , 30 , 40]
// console.log(arr)
// //* (4) [10, 20, 30, 40]
// arr.push(true , 5)
// console.log(arr)
// //* (6) [10, 20, 30, 40, true, 5]

//! pop()
// arr.pop()
// console.log(arr)
// //* (3) [10, 20, 30]

//!shift and unshift
// arr.shift()
// console.log(arr)
// //* (3) [20, 30, 40]

// arr.unshift(true , 'hello' , 30)
// console.log(arr)
// //* (6) [true, 'hello', 30, 20, 30, 40]

//! splice()
// let arr1 = [1,2,3,true,'hello']
// console.log(arr1)
// //* (5) [1, 2, 3, true, 'hello']
// let x = arr1.splice(1,2)
// console.log(arr1) 
// //* (3) [1, true, 'hello']
// console.log(x) 
// //* (2) [2, 3]     -------------Deleted value
// let x1 = arr1.splice(4 , 0 ,'hii', 'byee')
// console.log(arr1)
// //* (7) [1, 2, 3, true, 'hii', 'byee', 'hello']

//! slice
// let arr2 = [27, 33 , 40 , 50]
// console.log(arr2)
// //* (4) [27, 33, 40, 50]
// let x2 = arr2.slice(1,3)
// console.log(x2)
// //* (2) [33, 40]



//! Problems
//? 1.display only numbers from array list

// let arr = [10,'hai',false,220,'bye',null,'500',true,250,undefined] 
// arr.filter((arr)=>{
//     if (typeof(arr) == 'number'){
//         console.log(arr)
//     }
// })

//! using for loop

// for (let i=0 ; i <= arr.length ; i++ ){
//     if (typeof(arr[i]) == 'number'){
//         console.log(arr[i])
//     }
// }

//* 10 220 250



// //? 2.display even numbers

// let arr1 = [10,15,20,25,30,35,40,45,50]
// let x = arr1.map((arr1)=>{
//     if (arr1%2==0){
//         console.log(arr1)
//     }
// })


//! using for loop
// for (let i=0 ; i<=arr1.length ; i++){
//     if (arr1[i]%2==0){
//     console.log(arr1[i])
//      }
// }

//* 10 20 30 40 50



// //? 3.print Square number
// let arr2 = [1,2,3,4,5,6,7,8,9,10]
// arr2.map((arr2)=>{
//     console.log(arr2 *arr2)
// })

//! using for loop
// for (let i=0 ; i < arr2.length ; i++){
//     console.log(arr2[i] * arr2[i])
// }

//* 1 4 9 16 25 36 49 64 81 100



// //? 4.print 2nd Largest number
// let arr3 = [63,264,8,802,420,50,758,350,92,375];
// let a = arr3.sort((a,b) => {
//     return b-a
// })
// console.log(a)
// console.log(arr3[1])
//* 758



// //? 5>Display Only odd numbers
// let arr4 = [10,'ha',false,24,'bye',12,'55',true,250,null,500]
// let x = arr4.map((arr4)=>{
//     if ( typeof(arr4) == 'number'){
//     if (arr4%2!=0){
//         console.log(arr4)
//     }
// }} 
// )

//! using for loop
// {for (let i=0 ; i<=arr4.length ; i++){
//     if (typeof(arr4[i]) == 'number'){
//     if (arr4[i]%2!=0){
//     console.log(arr4[i])
//      }
// }}}

//* []