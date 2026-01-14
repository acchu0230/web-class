let cred = {
    name1 :"acchu",
    pass1 :"12345"
}

let valideform = (e)=>{
    e.preventDefault()
    let name = e.target[0]
    let pass = e.target[1]
    if(cred.name1 == name.value && cred.pass1 == pass.value){
        window.location.href="./AnonymusFunctions.html"
    }
    else{
        alert("invalid")
    }
}



let otp = document.getElementById('otp')
let genotp = ()=>{
    let otp1 = Math.round(Math.random()*10000)
    if(otp1 >= 1000){
        otp.innerText=otp1
    }
    else{
        genotp()
    }
}

let otp2 = genotp()

let validateotp = (e)=>{
    e.preventDefault()
    let value1 = document.innerText
    let valid = e.target[0].value
    console.log(valid)
    if(valid.value === value1){
        alert("valid")
    }
    else{
        alert("Invalid")
    }
}