<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tarefa 01 - Controle do Equipamento</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <main class="container">
        <header>
            <h1>Controle do Equipamento</h1>
            <p>Desenvolva a interface solicitada na avaliação.</p>
        </header>

        <section id="controle" class="card">
            <div id="status" class="status">
                <h2>Status: <span id="statusText">Desligado</span></h2>
            </div>

            <div class="controles">
                <button id="btnLigarDesligar" class="Cbtnligar">Ligar</button>
                <button id="btnResetar" class="Cbtnresetar">Resetar Tudo</button>
            </div>

            <div class="color-seletor">
                <label for="corEquipamento">Escolha a cor do equipamento:</label>
                <input type="color" id="corEquipamento" value="#4CAF50">
            </div>
        </section>
    </main>

    <script src="Script.js"></script>
</body>
</html>
