// ========================================
// 1. MENU HAMBÚRGUER (INDEX)
// ========================================
const botaoMenu = document.querySelector("#btn-menu");
const menu = document.querySelector(".nav");

if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", function () {
        menu.classList.toggle("ativo");
        menu.classList.toggle("active");

        const menuAberto = menu.classList.contains("ativo");
        botaoMenu.setAttribute("aria-expanded", menuAberto);
        botaoMenu.setAttribute(
            "aria-label",
            menuAberto ? "Fechar menu" : "Abrir menu"
        );
        botaoMenu.textContent = menuAberto ? "✕" : "☰";
    });

    menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            menu.classList.remove("ativo", "active");
            botaoMenu.setAttribute("aria-expanded", "false");
            botaoMenu.setAttribute("aria-label", "Abrir menu");
            botaoMenu.textContent = "☰";
        });
    });
}

// ========================================
// 2. AUTENTICAÇÃO (CADASTRO E LOGIN)
// ========================================
const authForm = document.querySelector(".auth-form");

if (authForm) {
    authForm.addEventListener("submit", function (event) {
        // Impede que a página apenas reinicie!
        event.preventDefault();

        const campoNome = document.getElementById("nome");
        const campoConfirmarSenha = document.getElementById("confirmar-senha");
        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value;

        // SE ESTIVER NA PÁGINA DE CADASTRO
        if (campoConfirmarSenha) {
            if (senha !== campoConfirmarSenha.value) {
                alert("As senhas não são iguais!");
                return;
            }

            const tipoUsuario = document.getElementById("tipo").value;
            const novoUsuario = {
                nome: campoNome ? campoNome.value.trim() : "Dr(a). Veterinário(a)",
                email: email,
                senha: senha,
                tipo: tipoUsuario
            };

            localStorage.setItem("animalPlanetUsuario", JSON.stringify(novoUsuario));
            alert("Conta criada com sucesso! Redirecionando para o painel...");
            window.location.href = "veterinario.html";
            return;
        }

        // SE ESTIVER NA PÁGINA DE LOGIN
        const dadosSalvos = JSON.parse(localStorage.getItem("animalPlanetUsuario"));

        if (dadosSalvos && dadosSalvos.email === email && dadosSalvos.senha !== senha) {
            alert("Senha incorreta. Tente novamente.");
            return;
        }

        // Se ainda não houver cadastro prévio no navegador, cria uma sessão ativa com o e-mail digitado
        if (!dadosSalvos) {
            const nomeExtraido = email.split("@")[0];
            const nomeFormatado = nomeExtraido.charAt(0).toUpperCase() + nomeExtraido.slice(1);
            localStorage.setItem(
                "animalPlanetUsuario",
                JSON.stringify({
                    nome: "Dr(a). " + nomeFormatado,
                    email: email,
                    tipo: "veterinario"
                })
            );
        }

        // Redireciona para a página inicial do veterinário
        window.location.href = "veterinario.html";
    });
}

// ========================================
// 3. PAINEL DO VETERINÁRIO (SAUDAÇÃO E LOGOUT)
// ========================================
const nomeVetEl = document.getElementById("vet-nome");
const btnSair = document.getElementById("btn-sair");

if (nomeVetEl) {
    const usuario = JSON.parse(localStorage.getItem("animalPlanetUsuario"));
    if (usuario && usuario.nome) {
        nomeVetEl.textContent = usuario.nome;
    }
}

if (btnSair) {
    btnSair.addEventListener("click", function (event) {
        event.preventDefault();
        window.location.href = "login.html";
    });
}