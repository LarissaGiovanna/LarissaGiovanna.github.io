const filtros = [
    document.getElementById('filtro-todas'),
    document.getElementById('filtro-web'),
    document.getElementById('filtro-mobile'),
    document.getElementById('filtro-programacao'),
    document.getElementById('filtro-idiomas')
];
const certificados = document.querySelectorAll('.certificado');

function filtrar(categoria) {
    certificados.forEach((certificado) => {
        if (categoria === 'todas' || certificado.dataset.categoria === categoria) {
            certificado.style.display = 'flex';
        }
        else {
            certificado.style.display = 'none';
        }
    });
}

filtros[0].addEventListener('click', () => {
    filtrar('todas');
    filtros.forEach((filtro) => {
        filtro.classList.remove('ativo');
        filtro.classList.add('desligado');
    });
    filtros[0].classList.add('ativo');
    filtros[0].classList.remove('desligado');
});

filtros[1].addEventListener('click', () => {
    filtrar('web');
    filtros.forEach((filtro) => {
        filtro.classList.remove('ativo');
        filtro.classList.add('desligado');
    });
    filtros[1].classList.add('ativo');
    filtros[1].classList.remove('desligado');
});

filtros[2].addEventListener('click', () => {
    filtrar('mobile');
    filtros.forEach((filtro) => {
        filtro.classList.remove('ativo');
        filtro.classList.add('desligado');
    });
    filtros[2].classList.add('ativo');
    filtros[2].classList.remove('desligado');
});

filtros[3].addEventListener('click', () => {
    filtrar('programacao');
    filtros.forEach((filtro) => {
        filtro.classList.remove('ativo');
        filtro.classList.add('desligado');
    });
    filtros[3].classList.add('ativo');
    filtros[3].classList.remove('desligado');
});

filtros[4].addEventListener('click', () => {
    filtrar('idiomas');
    filtros.forEach((filtro) => {
        filtro.classList.remove('ativo');
        filtro.classList.add('desligado');
    });
    filtros[4].classList.add('ativo');
    filtros[4].classList.remove('desligado');
});
