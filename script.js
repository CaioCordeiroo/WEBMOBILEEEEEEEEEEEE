document.getElementById('ano-atual').textContent = new Date().getFullYear();

const btnTema = document.getElementById('btn-tema');

function aplicarTema(tema) {
    document.body.setAttribute('data-tema', tema);
    btnTema.textContent = tema === 'claro' ? '🌙' : '☀️';
    btnTema.setAttribute('aria-label', tema === 'claro' ? 'Ativar tema escuro' : 'Ativar tema claro');
    localStorage.setItem('tema', tema);
}

const temaSalvo = localStorage.getItem('tema') || 'escuro';
aplicarTema(temaSalvo);

btnTema.addEventListener('click', () => {
    const temaAtual = document.body.getAttribute('data-tema');
    aplicarTema(temaAtual === 'claro' ? 'escuro' : 'claro');
});


const btnMais = document.getElementById('btn-mais');
const sobreExtra = document.getElementById('sobre-extra');

btnMais.addEventListener('click', () => {
    const expandido = btnMais.getAttribute('aria-expanded') === 'true';

    if (expandido) {
        sobreExtra.classList.add('oculto');
        btnMais.textContent = 'Ler mais ▾';
        btnMais.setAttribute('aria-expanded', 'false');
    } else {
        sobreExtra.classList.remove('oculto');
        btnMais.textContent = 'Ler menos ▴';
        btnMais.setAttribute('aria-expanded', 'true');
    }
});


const form = document.getElementById('form-contato');

function mostrarErro(id, msg) {
    document.getElementById(id).textContent = msg;
}

function limparErros() {
    ['erro-nome', 'erro-email', 'erro-mensagem'].forEach(id => {
        document.getElementById(id).textContent = '';
    });
}

function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    limparErros();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    let valido = true;

    if (nome.length < 3) {
        mostrarErro('erro-nome', 'Por favor, informe seu nome completo.');
        valido = false;
    }

    if (!validarEmail(email)) {
        mostrarErro('erro-email', 'Informe um e-mail válido.');
        valido = false;
    }

    if (mensagem.length < 10) {
        mostrarErro('erro-mensagem', 'A mensagem deve ter pelo menos 10 caracteres.');
        valido = false;
    }

    if (valido) {
        const sucesso = document.getElementById('sucesso-msg');
        sucesso.classList.remove('oculto');
        form.reset();
        setTimeout(() => sucesso.classList.add('oculto'), 5000);
    }
});
