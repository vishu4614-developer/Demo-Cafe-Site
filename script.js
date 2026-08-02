const menubtn = document.getElementById("btn1");
const menu = document.getElementById("menu")
const findbtn = document.getElementById("btn2")
const find = document.getElementById("find")
const aboutbtn = document.getElementById("aboutbtn")
const about = document.getElementById("about")
const menubtn2 = document.getElementById("menubtn")
const gallerybtn = document.getElementById("gallerybtn")
const gallery = document.getElementById("gallery")
const reviewbtn = document.getElementById("reviewsbtn")
const review = document.getElementById("reviews")
const visitbtn = document.getElementById("visitbtn")

menubtn.addEventListener('click', ()=>{
    menu.scrollIntoView({
        behavior:"smooth"
    })
})

findbtn.addEventListener("click",()=>{
    find.scrollIntoView({
        behavior:"smooth"
    })
})

aboutbtn.addEventListener("click", ()=>{
    about.scrollIntoView({
        behavior:"smooth"
    })
})

menubtn2.addEventListener("click", ()=>{
    menu.scrollIntoView({
        behavior:"smooth"
    })
})

gallerybtn.addEventListener("click", ()=>{
    gallery.scrollIntoView({
        behavior:"smooth"
    })
})

reviewbtn.addEventListener("click", ()=>{
    review.scrollIntoView({
        behavior:"smooth"
    })
})

visitbtn.addEventListener("click", ()=>{
    find.scrollIntoView({
        behavior:"smooth"
    })
})
