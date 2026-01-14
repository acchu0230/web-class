// let d = new Date()
// console.log(d)
// let day = d.getDay()
// switch (day){
//     case 0 : console.log("Sunday")
//     break;
//     case 1 : console.log("Monday")
//     break;
//     case 2 : console.log("Tuesday")
//     break;
//     case 3 : console.log("Wednesday")
//     break;
//     case 4 : console.log("Thursday")
//     break;
//     case 5 : console.log("Friday")
//     break;
//     case 6 : console.log("Saturday")
//     break;
// }


//todo:- Creating Functions inside the object
// let person = {
//     fname:'Dinga',
//     lname:'Raja',
//     fullname : function (){
//         console.log(`Hello ${this.fname} ${this.lname}`)
//     },
//     DOB : 1946 , 
//     calcage : function (){
//         let dateobj = new Date()
//         let age = dateobj.getFullYear() - this.DOB
//         console.log(`${this.fname} age is ${age}`)
//     }
// }
// person.fullname()
// person.calcage()


//*
// let person = {
//     name:'Dingi',
//     education :{
//         degree:'hotel management',
//         college :'empire',
//     }, 
//     address:{
//         city:'Biryani Nagar',
//         street:'Kabab street',
//         landmark:'bone statue'
//     },
//     // details:function(){
//         // console.log(`${person.name} is from ${person.address.city , person.address.street} near ${address.landmark} graguated from ${education.college} in the degree of ${education.degree}`) //! Error
//     // }
// }

// let details = `${person.name} is from ${person.address.city , person.address.street} near ${person.address.landmark} graguated from ${person.education.college} in the degree of ${person.education.degree}`
// console.log(details)


//todo:- Creating objects inside the function

// let person = function(fname , lname , place , dob){
//     let d = new Date()
//     let res = d.getFullYear() - dob
//     let details={
//         firstname:fname,
//         lastname:lname,
//         place:place,
//         dob:dob,
//         age:res
//     }
//     console.log(details)
// }

// person('dinga','rani','bangalore',2000)


let arr = [10,20,30,40,50,30,15,30,200,50]
// console.log(arr)
// arr[5]=60
// console.log(arr)
// delete arr[4]
// console.log(arr)
// arr[4]=40
// console.log(arr)
// arr.push('hii' , true)
// console.log(arr)
// arr.pop()
// console.log(arr)
// arr.unshift(0)
// console.log(arr)
// arr.shift()
// console.log(arr)
// let x = arr.splice(2,3)
// console.log(arr)
// console.log(x)
// let y = arr.splice(4,1,"hello")
// console.log(arr)
// let x = arr.slice(2,5)
// console.log(x)
// let y = arr.indexOf(30)
// console.log(y)
// let x = arr.lastIndexOf(30)
// console.log(x)
// arr.reverse()
// console.log(arr)
// // let y = arr.join()
// // console.log(y)
// console.log(arr.includes(300))
// let squ = arr.map((arr)=>{
//     console.log(arr*arr)
// })
// console.log(squ)

// let even = arr.map((arr,elem,val)=>{
//     if(arr%2!=0){
//         console.log(elem)
//     }
// })

// for (let i=0 ; i<=arr.length ; i++){
//     console.log(arr[i])
//     console.log(i)
// }

// let y = arr.filter((arr)=>{
//     console.log(arr%2==0)
//     return arr%2==0
// })
// console.log(y)

// for (let i=0 ; i<=arr.length ; i++){
//     if(i%2==0){
//         console.log(i)
//     }
// }

// let x = arr.reduce((prev,cur)=>{
//     sum=prev+cur
//     return sum
// })
// console.log(x)

// let x = arr.sort((x,y)=>{
//     return y-x
// })
// console.log(x)
// let y = x[2]
// console.log(y)


// let x = [10,20,30]
// let y = [40,50,60]
// let z = [x,y]
// console.log(z)
// console.log(x,...y)
// console.log(...x,y)


// let spreadop = (...a)=>{
//     console.log(a)
//     console.log(...a)
// }
// spreadop(1,2,3,4,5,6,7,8,9,0)

let str = 123
let rev = ""
for(let i=0 ; i<=str ; i++){
    rev = i + rev
}
console.log(rev)
 