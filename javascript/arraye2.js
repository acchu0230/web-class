// let student = [
//     {
//         fname:'Dinga',
//         lname:'Raja',
//         place:'bangalore',
//         dob:'2002-10-30',
//         degree:'Bsc',
//         streem:'Emcs',
//     },

//     {
//         fname:'Dingi',
//         lname:'Rani',
//         place:'bangkok',
//         dob:'2000-12-31',
//         degree:'Bsc',
//         streem:'smcs',
        
//     },

//     {
//         fname:'smith',
//         lname:'R',
//         place:'bidar',
//         dob:'2002-11-02',
//         degree:'Be',
//         streem:'cse'
//     },

//     {
//         fname:'allen',
//         lname:'bhai',
//         place:'mangalore',
//         dob:'2002-10-30',
//         degree:'be',
//         streem:'civil'
//     },

//     {
//         fname:'scott',
//         lname:'king',
//         place:'bellari',
//         dob:'2003-11-02',
//         degree:'be',
//         streem:'cse'
//     }
// ]

// console.log(student)
// let stu = student[0]
// console.log(stu)

// console.warn('using for looop')
// for (i=0 ; i<student.length ; i++){
//     console.log(`${student[i].fname} is from ${student[i].place}`)
// }


// console.warn('using Map')
// student.map((elem)=>{
//     console.log(`${elem.fname} is from ${elem.place}`)
// })


// //! calculate age
// student.map((elem) =>{
// let yyyy = elem.dob.slice(0,4)
// let dateobj = new Date()
// let age = dateobj.getFullYear() - yyyy
// console.log(`${elem.fname} is from ${elem.place} age is ${age}`) 
// }
// )

// //! extract cse
// // let csearr = student.filter(elem => elem.streem === 'cse')
// // console.log(csearr)


let products = [
    {
        title:'Laptop',
        desc:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati, sapiente?',
        catagory:'Electronics',
        // price:.
    },
    {
        title:'mobile',
        desc:'1Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati, sapiente?',
        catagory:'Electronics',
        price:15000
    },
    {
        title:'T-shirt',
        desc:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati, sapiente?',
        catagory:'mens ware',
        price:1200,
    },
    {
        title:'pants',
        desc:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati, sapiente?',
        catagory:'mens ware',
        price:1600
    },
]


let sum = products.reduce((a,b)=>{
    return a + b.price
},0)
console.log(sum)
