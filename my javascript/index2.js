let countEL = document.getElementById("count")
let saveEl = document.getElementById("save-el")
let count = 0


function increment(){
    count = count + 1
    countEL.innerText = count
}


function save(){
    let countStr = count + " - "
    saveEl.innerText += countStr
    console.log(count)
}

