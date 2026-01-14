let digitalclock = ()=> {
    let display = document.getElementsByClassName("display")
    let dateobj = new Date()

    display[0].innerText = dateobj.toLocaleDateString()
    display[1].innerText= dateobj.toLocaleTimeString()

    // display[0].innerText = time
    // display[1].innerText = date
}