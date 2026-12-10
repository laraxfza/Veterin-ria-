
import { supabase } from './supabase.js';

// Localiza o formulário e os elementos da tela
const formulario = document.getElementById('formCadastro');
const mensagem = document.getElementById('mensagemCadastro');
const botao = document.getElementById('botaoCadastro');

// Mostra mensagens na página
function mostrarMensagem(texto, erro = false) {
    mensagem.textContent = texto;
    mensagem.style.color = erro ? '#c6283d' : '#218838';
}

// Traduz alguns erros do Supabase para português
function traduzirErro(erro) {
    const texto = erro.message.toLowerCase();

    if (texto.includes('already registered') ||
        texto.includes('already exists')) {
        return 'Este e-mail já está cadastrado.';
    }

    if (texto.includes('password')) {
        return 'A senha precisa ter pelo menos 8 caracteres.';
    }

    if (texto.includes('email')) {
        return 'Verifique se o e-mail foi digitado corretamente.';
    }

    return 'Não foi possível realizar o cadastro. Tente novamente.';
}

// Executa quando o usuário envia o formulário
formulario.addEventListener('submit', async function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const clinica = document.getElementById('clinica').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const tipo = document.getElementById('tipo').value;
    const senha = document.getElementById('senha').value;
    const confirmarSenha = document.getElementById('confirmar-senha').value;

    // Confere se as duas senhas são iguais
    if (senha !== confirmarSenha) {
        mostrarMensagem('As senhas não são iguais.', true);
        return;
    }

    if (senha.length < 8) {
        mostrarMensagem('A senha precisa ter pelo menos 8 caracteres.', true);
        return;
    }

    botao.disabled = true;
    botao.textContent = 'Cadastrando...';

    // Envia os dados para o Supabase Auth
    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: senha,
        options: {
            data: {
                nome: nome,
                clinica: clinica,
                telefone: telefone,
                tipo_atendimento: tipo
            }
        }
    });

    botao.disabled = false;
    botao.textContent = 'Criar conta';

    if (error) {
        mostrarMensagem(traduzirErro(error), true);
        return;
    }

    if (data.user) {
        mostrarMensagem(
            'Cadastro realizado com sucesso! Agora você pode entrar na sua conta.'
        );

        formulario.reset();
    }
});
