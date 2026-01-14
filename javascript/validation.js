let errborder = '2px solid red'


let handlesub = (e) =>{
    let error = document.getElementById('error')
    e.preventDefault()
    let email= e.target[0]
    let password = e.target[1]
    if ((email.value === "" || email.value === null) || (password.value === "" || password.value === null))
    {
        email.style.border=errborder
        password.style.border=errborder
        error.innerText='Email or password feild is empty'
        error.style.cssText="color:red;  text-align:right"
    }
else{
    alert('welcome')
    }
}

let valid = (e)=>{
    let error = document.getElementById('error')
    e.preventDefault()
    let email = e.target[0]
    let password = e.target[1]

    let cred = {
        email : "admin@123",
        password : "12345"
    }

    if (email.value === cred.email && password.value === cred.password){
        window.location.href="./timming.html"
    }
    else{
        email.style.border=errborder
        password.style.border=errborder
        error.innerText='Email or password feild is empty'
        error.style.cssText = "color:red;  text-align:right"
    }

}