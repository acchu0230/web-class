let box = document.getElementById('box')
let red = ()=>{
    box.classList.add('red')
    box.classList.remove('yellow')
    box.classList.remove('green')
}
let yellow = ()=>{
    box.classList.add('yellow')
    box.classList.remove('red')
    box.classList.remove('green')
}

let green = ()=>{
    box.classList.add('green')
    box.classList.remove('yellow')
    box.classList.remove('red')
}


let onof = ()=>{
let btn = document.getElementById('btn') 
btn.classList.toggle('on')
btn.classList.toggle('off');
(btn.innerText === 'ON') ? btn.innerText='OFF' : btn.innerText='ON'
}


let dark = ()=>{
    document.body.classList.toggle('dark')
    document.body.classList.toggle('light');
    (btn1.innerText === 'LIGHT') ? btn1.innerText='DARK' : btn1.innerText='LIGHT'
}


