const corEquipamento = document.getElementById('corEquipamento');
        corEquipamento.addEventListener('input', (event) => {
            document.body.style.backgroundColor = event.target.value;
        });
const btnLigar = document.getElementById('btnLigar');
        const btnDesligar = document.getElementById('btnDesligar');
        const btnResetar = document.getElementById('btnResetar');
        const statusText = document.getElementById('statusText');
        const colorInput = document.getElementById('corEquipamento');
        const body = document.body;

        let ligado = false;

        function mudarStatus() {
            if (ligado === true) {
                statusText.textContent = 'Ligado';
            } else {
                statusText.textContent = 'Desligado';
            }
        }

        function mudarCor() {
            if (ligado === true && colorInput) {
                body.style.backgroundColor = colorInput.value;
            } else {
                body.style.backgroundColor = '#ffffff';
            }
        }


        
        function ligarEquipamento() {
            ligado = true;
            mudarStatus();
            mudarCor();
        }

        function desligarEquipamento() {
            ligado = false;
            mudarStatus();
            mudarCor();
        }

        function resetarEquipamento() {
            ligado = false;
            mudarStatus();
            body.style.backgroundColor = '#ffffff';

            if (colorInput) {
                colorInput.value = '#4CAF50';
            }
        }

        if (btnLigar) {
            btnLigar.addEventListener('click', ligarEquipamento);
        }

        if (btnDesligar) {
            btnDesligar.addEventListener('click', desligarEquipamento);
        }

        if (btnResetar) {
            btnResetar.addEventListener('click', resetarEquipamento);
        }

        if (colorInput) {
            colorInput.addEventListener('input', function () {
                mudarCor();
            });
        }