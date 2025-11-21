const menuBtn = document.getElementsByClassName("hamburguer")
const menu = document.getElementById("myHamburguer")
const slides = document.getElementsByClassName("mySlides")
const retangulos = document.getElementById("retangulos")
const pausarBtn = document.getElementById("myBtn")
const video = document.getElementById("myVideo")
const submitBtn = document.querySelector('.footer-form input[type="submit"]')

let confirmacaoAberta = false;


menuBtn.item(0).addEventListener("click", () => {
    menuOculto()
})


function menuOculto() {
    if (menu.style.display === "block") {
        menu.style.display = "none"
    } else {
        menu.style.display = "block"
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
        video.play()
        pausarBtn.textContent = "Pause"
    } else {
        video.pause()
        pausarBtn.textContent = "Play"
    }
}



submitBtn.addEventListener("click", (event) => {
    event.preventDefault();
    if (confirmacaoAberta) return;
    confirmacaoAberta = true;

    const confirmacao = document.createElement("section");
    confirmacao.innerHTML = `<h1>Confirmação</h1>
                        <p class="sub">Revise os detalhes abaixo antes de finalizar sua viagem.</p>

                        <div class="linha">
                            <div class="rotulo">Nome</div>
                            <div id="nome" class="valor">{{nome}}</div>
                        </div>

                        <div class="linha">
                            <div class="rotulo">Sobrenome</div>
                            <div id="sobrenome"
                                class="valor">{{sobrenome}}</div>
                        </div>

                        <div class="linha">
                            <div class="rotulo">Email</div>
                            <div id="email"
                                class="valor valor--pequeno">{{email}}</div>
                        </div>

                        <div class="linha"
                            style="border-bottom:0;padding-bottom:0">
                            <div class="rotulo">Mensagem</div>
                            <div id="mensagem"
                                class="valor valor--pequeno">{{mensagem}}</div>
                        </div>

                        <div class="acoes" style="margin-top:22px">
                            <button id="confirm-btn" class="botao botao--primario"
                                type="button">Finalizar Reserva</button>
                            <button id="edit-btn" class="botao botao--sec"
                                type="button">Editar</button>
                        </div>
                    </section>

                    <aside class="painel-dir" aria-hidden="false">
                        
                        <div>
                            <div class="resumo-titulo">Resumo Rápido</div>
                            <div class="detalhe">Passagem: Suborbital • Duração:
                                10
                                min
                                • Janela: Manhã</div>

                        </div>
                    </aside>`;

    confirmacao.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        border: 1px solid #ccc;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        padding: 20px;
        width: 300px;
        border-radius: 8px;
    `;

    const overlay = document.createElement("div");
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        z-index: 999;
    `;
    
    document.body.appendChild(overlay);
    document.body.appendChild(confirmacao);

    overlay.addEventListener("click", () => {
        confirmacaoAberta = false;
        document.body.removeChild(confirmacao);
        document.body.removeChild(overlay);
    });

    document.getElementById("confirm-btn").addEventListener("click", () => {
        confirmacaoAberta = false;
        document.body.removeChild(confirmacao);
        document.body.removeChild(overlay);
    });
});

