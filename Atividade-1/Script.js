const btnLigarDesligar = document.getElementById('btnLigarDesligar');
const btnResetar = document.getElementById('btnResetar');
const statusText = document.getElementById('statusText');
const colorInput = document.getElementById('corEquipamento');
const body = document.body;

let ligado = false;


// Altera o texto do status
function mudarStatus() {
    if (ligado === true) {
        statusText.textContent = 'Ligado';
        btnLigarDesligar.textContent = 'Desligar';

        btnLigarDesligar.classList.remove('Cbtnligar');
        btnLigarDesligar.classList.add('Cbtndesligar');

    } else {
        statusText.textContent = 'Desligado';
        btnLigarDesligar.textContent = 'Ligar';

        btnLigarDesligar.classList.remove('Cbtndesligar');
        btnLigarDesligar.classList.add('Cbtnligar');
    }
}


// Altera a cor do fundo
function mudarCor() {
    if (ligado === true && colorInput) {
        body.style.backgroundColor = colorInput.value;
    } else {
        body.style.backgroundColor = '#ffffff';
    }
}


// Liga ou desliga o equipamento
function alternarEquipamento() {
    ligado = !ligado;

    mudarStatus();
    mudarCor();
}


function resetarEquipamento() {
    // Reseta somente a cor
    body.style.backgroundColor = '#ffffff';

    if (colorInput) {
        colorInput.value = '#4CAF50';
    }
}


// Botão único Ligar/Desligar
if (btnLigarDesligar) {
    btnLigarDesligar.addEventListener('click', alternarEquipamento);
}


// Botão Resetar
if (btnResetar) {
    btnResetar.addEventListener('click', resetarEquipamento);
}


// Escolha da cor
if (colorInput) {
    colorInput.addEventListener('input', function () {
        mudarCor();
    });
}
