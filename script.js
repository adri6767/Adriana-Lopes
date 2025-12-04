function showContextualizacao() {
    const ctx = document.getElementById('contextualizacao');
    const anal = document.getElementById('analise');

    anal.classList.remove('show');
    anal.style.display = 'none';

    ctx.style.display = 'flex';
    setTimeout(() => ctx.classList.add('show'), 10);
}

function showAnalise() {
    const ctx = document.getElementById('contextualizacao');
    const anal = document.getElementById('analise');

    ctx.classList.remove('show');
    ctx.style.display = 'none';

    anal.style.display = 'flex';
    setTimeout(() => anal.classList.add('show'), 10);
}
