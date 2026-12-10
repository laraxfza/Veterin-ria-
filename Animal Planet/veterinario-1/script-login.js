// Mostrar ou ocultar senha
function mostrarSenha(id) {
    const campo = document.getElementById(id);

    if (campo.type === "password") {
        campo.type = "text";
    } else {
        campo.type = "password";
    }
}

// Verificar se as senhas são iguais
const formulario = document.querySelector(".acesso-form");

formulario.addEventListener("submit", function(event) {

    const senha = document.getElementById("senha").value;
    const confirmar = document.getElementById("confirmar-senha").value;

    if (senha !== confirmar) {
        event.preventDefault();
        alert("As senhas não são iguais!");
    }

});