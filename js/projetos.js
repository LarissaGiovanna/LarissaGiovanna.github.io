const sectAcademicos = document.getElementById('academicos');
const sectPessoais = document.getElementById('pessoais');
const projetosAcademicos = document.getElementById('projetos-academicos');
const projetosPessoais = document.getElementById('projetos-pessoais');

sectAcademicos.addEventListener('click', () => {
    if (projetosAcademicos.style.display === 'flex') {
        projetosAcademicos.style.display = 'none';
        projetosPessoais.style.display = 'flex';
        sectAcademicos.classList.remove('ativo');
        sectAcademicos.classList.add('desligado');
        sectPessoais.classList.add('ativo');
        sectPessoais.classList.remove('desligado');
    }
    else {
        projetosAcademicos.style.display = 'flex';
        projetosPessoais.style.display = 'none';
        sectPessoais.classList.remove('ativo');
        sectPessoais.classList.add('desligado');
        sectAcademicos.classList.add('ativo');
        sectAcademicos.classList.remove('desligado');
    }
});

sectPessoais.addEventListener('click', () => {
    if (projetosAcademicos.style.display === 'flex') {
        projetosAcademicos.style.display = 'none';
        projetosPessoais.style.display = 'flex';
        sectAcademicos.classList.remove('ativo');
        sectAcademicos.classList.add('desligado');
        sectPessoais.classList.add('ativo');
        sectPessoais.classList.remove('desligado');
    }
    else {
        projetosPessoais.style.display = 'flex';
        projetosAcademicos.style.display = 'none';
        sectAcademicos.classList.add('ativo');
        sectAcademicos.classList.remove('desligado');
        sectPessoais.classList.remove('ativo');
        sectPessoais.classList.add('desligado');
    }
});
