const botaoTema = document.getElementById('modo-tema');

if (localStorage.getItem('tema') === 'claro') {
    document.documentElement.dataset.tema = 'claro';
    botaoTema.textContent = 'modo escuro';
}

botaoTema.addEventListener('click', () => {
    if (document.documentElement.dataset.tema === 'claro') {
        document.documentElement.dataset.tema = 'escuro';
        localStorage.setItem('tema', 'escuro');
        botaoTema.textContent = 'modo claro';
    }
    else {
        document.documentElement.dataset.tema = 'claro';
        localStorage.setItem('tema', 'claro');
        botaoTema.textContent = 'modo escuro';
    }
});
