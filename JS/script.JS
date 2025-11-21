const menuBtn = document.getElementsByClassName("hamburguer");
const menu = document.getElementById("myHamburguer")
const slides = document.getElementsByClassName("mySlides")
const retangulos = document.getElementById("retangulos")
const pausarBtn = document.getElementById("myBtn")
const video = document.getElementById("myVideo")
const submitBtn = document.querySelector('.footer-form input[type="submit"]');


menuBtn.item(0).addEventListener("click", () => {
    menuOculto()
})


function menuOculto() {
    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}


criarBotoes()



function criarBotoes() {
    for (let i = 0; i < slides.length; i++) {
        retangulos.children[i].style.cursor = "pointer"

        retangulos.children[i].addEventListener("click", () => {
            mostrarSlide(i)
        })
    }

    mostrarSlide(0)
}

function mostrarSlide(n) {
    slideIndex = n

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none"
    }

    for (let i = 0; i < retangulos.children.length; i++) {
        retangulos.children[i].querySelector("rect").style.fill = "#d9d9d9"
    }

    slides[slideIndex].style.display = "block"
    retangulos.children[slideIndex].querySelector("rect").style.fill = "#ffffff"
}



pausarBtn.addEventListener("click", () => {
    pausarVideo()
})

function pausarVideo() {
    if (video.paused) {
        video.play();
        pausarBtn.textContent = "Pause";
    } else {
        video.pause();
        pausarBtn.textContent = "Play";
    }
}



submitBtn.addEventListener("click",()=>{
    document.body.innerHTML = `
     
`
})

