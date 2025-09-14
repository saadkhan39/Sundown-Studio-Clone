const scroll = new LocomotiveScroll({
    el: document.querySelector('.main'),
    smooth: true
});

function imgChange(){
    let elemCon = document.querySelector(".elem-container")
let fixedImg =document.querySelector(".fixed-image")
elemCon.addEventListener("mouseenter", function () {
    fixedImg.style.display = "block";
});

elemCon.addEventListener("mouseleave", function () {
    fixedImg.style.display = "none";
});

let elem =document.querySelectorAll(".elem")
elem.forEach(function(e){
    e.addEventListener("mouseenter",function(){
        let image =e.getAttribute("data-image")
        fixedImg.style.backgroundImage=`url(${image})`
    })
})
}
imgChange()


function swiper(){
    
  var swiper = new Swiper(".mySwiper", {
      slidesPerView: "auto",
      centeredSlides: true,
      spaceBetween: 100,
    });
}
swiper()

// function menu(){
//     let menu= document.querySelector(".nav h3")
// let full =document.querySelector(".full-scr")
// let navimg =document.querySelector(".page1 .nav img")
// let isOpen =false
// menu.addEventListener("click", function(){
//         if (!isOpen) {
//             full.style.top ="0"
//             navimg.style.opacity = 0
//             isOpen = true
//         } else {
//             full.style.top = "-100%"
//             navimg.style.opacity = 1
//             isOpen = false
//         }
//     })
// }
// menu()

function loader(){
let loader =document.querySelector(".loader")
setTimeout(function(){
    loader.style.top="-100%"
},4200)
}
loader()