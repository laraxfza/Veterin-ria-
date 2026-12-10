
import { supabase } from './supabase.js';

const formulario = document.getElementById('formLogin');
const mensagem = document.getElementById('mensagemLogin');
const botao = document.getElementById('botaoLogin');

// Mostra mensagens para o usuário
function mostrarMensagem(texto, erro = false) {
    mensagem.textContent = texto;
    mensagem.style.color = erro ? '#c6283d' : '#218838';
}

// Faz o login quando o formulário é enviado
formulario.addEventListener('submit', async function(event) {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;

    botao.disabled = true;
    botao.textContent = 'Entrando...';

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: senha
    });

    botao.disabled = false;
    botao.textContent = 'Entrar';

    if (error) {
        const textoErro = error.message.toLowerCase();

        if (
            textoErro.includes('invalid login credentials') ||
            textoErro.includes('invalid credentials')
        ) {
            mostrarMensagem('E-mail ou senha incorretos.', true);
        } else if (textoErro.includes('email not confirmed')) {
            mostrarMensagem('Confirme seu e-mail antes de entrar.', true);
        } else {
            mostrarMensagem('Não foi possível entrar. Verifique seus dados.', true);
        }

        return;
    }

    if (data.session) {
        mostrarMensagem('Login realizado! Abrindo o Animal Planet...');

        // Leva o usuário para a página protegida
        window.location.href = 'dashboard.html';
    }
});
