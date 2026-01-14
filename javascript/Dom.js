let elem = document.getElementById('header')

let change1 = ()=>{
    elem.innerText = ' I AM BAT-MAN'
    elem.style.color='red'
}

let change2 = ()=>{
    elem.innerText = 'I AM IRON-MAN'
    elem.style.color = 'blue'
    elem.style.backgroundColor = 'red'
}

let elem1 = document.getElementById('butt')
let ch = ()=>{
    elem1.innerText = 'clicked'
}

let elem2 = document.getElementById('onn')
let onof = ()=>{
    if (elem2.innerText === 'ON'){
        elem2.innerText = 'OFF'
    }
    else{
        elem2.innerText = 'ON'
    }
}

let box = document.getElementById('b1')
let red = ()=>{
    box.style.backgroundColor='red'
}

let green = ()=>{
    box.style.backgroundColor='green'
}

let blue = ()=>{
    box.style.backgroundColor='blue'
}


let body = document.getElementById('body1')
let changecolor = () =>{
    let col = prompt('Enter color')
    body.style.backgroundColor=col
}

let textcolor = ()=>{
    let text = document.getElementsByClassName('text')
    text[0].style.backgroundColor="orange"
    text[1].style.color="blue"
    text[2].style.backgroundColor='green'
}


let box2 = document.getElementsByClassName('box2')
let des = ()=>{
    box2[0].innerHTML='<h2>Welcome</h2>'
    box2[1].style.backgroundColor= 'blue'
    box2[2].style.cssText=`
    border-radius:50%;
    background-color:red;
    `
}

let des1 = ()=>{
    box2[0].innerHTML='<h2>Welcome</h2>'
    box2[2].style.cssText= `
    background-color:blue;
    barder-radius:0
    `
    box2[1].style.cssText=`
    border-radius:50%;
    background-color:red;
    `
}

let changeimage = ()=>{

    //* Tag name selector
    // let image = document.getElementsByTagName('img')
    // image[0].src="./images/d2-removebg-preview.png"
    
    //* Class selector
    // let image = document.getElementsByClassName('imgclass')
    // image[0].src="./images/d2-removebg-preview.png"

    //* id selector
    // let image = document.getElementById('imgid')
    // image.src="./images/d2-removebg-preview.png"

    //* Querry Selector (we can give any selecter but we should provide extension of the selector (. or #) )
    // let image = document.querySelector('img')
    // image.src="./images/d2-removebg-preview.png"

    //* Querry selectorAll (we can give any selecter but we should provide extension of the selector (. or #) )
    let image = document.querySelectorAll('img')
    image[0].src="./images/d2-removebg-preview.png"
}
