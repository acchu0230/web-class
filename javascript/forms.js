let handlesub = (e) =>{
    let display = document.getElementById('display')
    e.preventDefault()
    let fname= e.target[0].value
    let lname = e.target[1].value
    let dob = e.target[2].value
    let year = dob.slice(0,4)
    let dateobj = new Date()
    let age = dateobj.getFullYear() - year
    display.innerHTML=`<h1>My Name is ${fname} ${lname} and my age is ${age}</h1>`
}



// let handlesub = (e) =>{
//     let error = document.getElementById('error')
//     let display = document.getElementById('display')
//     e.preventDefault()
//     let fname= e.target[0]
//     let lname = e.target[1]
//     if ((fname.value === "" || lname.value === "") || (fname.value === null || lname.value === null))
//     {
//         let errborder = '2px solid black'
//         fname
        
//     }
// else{
//     alert('welcome')
// }
// }
