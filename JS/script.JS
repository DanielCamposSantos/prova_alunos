document.addEventListener('DOMContentLoaded', () => {
	const menuBtn = document.getElementsByClassName("hamburguer")
	const menu = document.getElementById("myHamburguer")
	const slides = document.getElementsByClassName("mySlides")
	const retangulos = document.getElementById("retangulos")
	const pausarBtn = document.getElementById("myBtn")
	const video = document.getElementById("myVideo")
	const submitBtn = document.querySelector('.footer-form input[type="submit"]')

	let confirmacaoAberta = false
	let slideIndex = 0 

	if (menuBtn && menuBtn.item(0)) {
		menuBtn.item(0).addEventListener("click", () => {
			menuOculto()
		})
	}

	function menuOculto() {
		if (!menu) return
		if (menu.style.display === "block") {
			menu.style.display = "none"
		} else {
			menu.style.display = "block"
		}
	}

	criarBotoes()

	function criarBotoes() {
		if (!retangulos) return
		for (let i = 0; i < slides.length; i++) {
			if (!retangulos.children[i]) continue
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
			const rect = retangulos.children[i].querySelector("rect")
			if (rect) rect.style.fill = "#d9d9d9"
		}

		if (slides[slideIndex]) slides[slideIndex].style.display = "block"
		const activeRect = retangulos.children[slideIndex]?.querySelector("rect")
		if (activeRect) activeRect.style.fill = "#ffffff"
	}

	if (pausarBtn && video) {
		pausarBtn.addEventListener("click", () => {
			pausarVideo()
		})
	}

	function pausarVideo() {
		if (!video) return
		if (video.paused) {
			video.play()
			pausarBtn.textContent = "Pause"
		} else {
			video.pause()
			pausarBtn.textContent = "Play"
		}
	}

	if (submitBtn) {
		submitBtn.addEventListener("click", (event) => {
			event.preventDefault()

			if (confirmacaoAberta) return;
			confirmacaoAberta = true;

			// buscar valores no momento do clique (agora o DOM está carregado)
			let nome = document.getElementById("name").value
			let sobrenome = document.getElementById("surname").value
			let email = document.getElementById("email").value
			let mensagem = document.getElementById("message").value

			// verifica se os campos estao todos preenchidos
			let camposPreenchidos = nome == "" || sobrenome == "" || email == "" || mensagem == ""

			if (camposPreenchidos) {
				alert("Preencha os campos para iniciar a viagem")
				confirmacaoAberta = false
				return;
			}

			// ...existing code for confirmation overlay creation...
			const confirmacao = document.createElement("section")
			confirmacao.classList.add("confirmacao-box")
			confirmacao.innerHTML = `<h1>Confirmação</h1>
							<p class="sub">Revise os detalhes abaixo antes de finalizar sua viagem.</p>

							<div class="linha">
								<div class="rotulo">Nome</div>
								<div class="valor">${nome}</div>
							</div>

							<div class="linha">
								<div class="rotulo">Sobrenome</div>
								<div class="valor">${sobrenome}</div>
							</div>

							<div class="linha">
								<div class="rotulo">Email</div>
								<div class="valor pequeno">${email}</div>
							</div>

							<div class="linha"
								style="border-bottom:0;padding-bottom:0">
								<div class="rotulo">Mensagem</div>
								<div class="valor pequeno">${mensagem}</div>
							</div>

							<div class="acoes" style="margin-top:22px">
								<button id="confirm-btn" class="botao botao-primario"
									type="button">Finalizar Reserva</button>
								<button id="edit-btn" class="botao botao-sec"
									type="button">Editar</button>
							</div>
						</section>

						<aside class="painel-dir">
							<div>
								<div class="resumo-titulo">Resumo Rápido</div>
								<div class="detalhe">Passagem: Suborbital • Duração:
									10
									min
									• Janela: Manhã</div>

							</div>
						</aside>`;

			const overlay = document.createElement("div")
			overlay.classList.add("overlay")

			document.body.appendChild(overlay)
			document.body.appendChild(confirmacao)

			overlay.addEventListener("click", () => {
				confirmacaoAberta = false;
				document.body.removeChild(confirmacao)
				document.body.removeChild(overlay)
			})

			document.getElementById("confirm-btn").addEventListener("click", () => {
				confirmacaoAberta = false;
				document.body.removeChild(confirmacao)
				document.body.removeChild(overlay)
			})
		})
	}
})

