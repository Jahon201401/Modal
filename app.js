let openBtn = document.querySelector(".openBtn")
let closeBtn = document.querySelector("#closeBtn")
let modal = document.querySelector(".modal")
let overlay = document.querySelector(".overlay")

openBtn.addEventListener('click',()=>{
    modal.classList.remove("hidden")
    overlay.classList.remove("hidden")
})

closeBtn.addEventListener('click',()=>{
    modal.classList.add("hidden")
    overlay.classList.add("hidden")
})

document.addEventListener('keydown',(e)=>{
    if(e.key === 'Enter'){
        modal.classList.remove("hidden")
        overlay.classList.remove("hidden")
    }

})

document.addEventListener('keydown',(e)=>{
    if(e.key === 'f'){
        modal.classList.add("hidden")
        overlay.classList.add("hidden")
    }
})