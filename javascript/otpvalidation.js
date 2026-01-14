
//* OTP Validation 
let display = document.getElementById('display')

let generateotp = ()=>{
    otp = Math.round(Math.random()*10000)
    if (otp >=1000){
        display.innerText=otp
    }
    else{
        generateotp()
    }
}

let text = document.getElementsByClassName('text')
let validateotp = (e)=>{
    e.preventDefault()
    let value1 = display.innerText
    let value2 = e.target[0]
    if(value2.value === value1){
        alert("verified")
    }
    else{
        alert("invalid")
    }
}






//* Password Validation 
let box = document.getElementById('box')
let value1 = document.getElementById('value1')
let valid = '2px solid green'
let valid1 = '2px solid red'
let valid2 = '2px solid orange'

let handlesubmit = (e)=>{
    e.preventDefault()
    let pass1 = e.target[0]
    let pass2 = e.target[1]

    if (pass1.value === pass2.value) {
        value1.innerHTML='<p>Passowrd match</p>'
        value1.style.color="green"
        pass1.style.border=valid
        pass2.style.border=valid
    } 
    else{
        value1.innerHTML='<p>Passowrd is not matching</p>'
        value1.style.color="red"
        pass1.style.border=valid1
        pass2.style.border=valid1
    }
}


let box1 = document.getElementById('box1')
let pass = document.getElementById('pass')
let passvalid = (e)=>{
    e.preventDefault()
    let password = e.target[0]

    if(password.value.length <= 3){
        pass.innerHTML='<p>weak password</p>'
        pass.style.color="red"
        box1.style.border=valid1
    }
    else if(password.value.length <= 5){
        pass.innerHTML='<p>Average password</p>'
        pass.style.color="orange"
        box1.style.border=valid2
    }
    else if(password.value.length >= 8){
        pass.innerHTML='<p>Strong PAssword</p>'
        pass.style.color="Green"
        box1.style.border=valid
    }
}



    