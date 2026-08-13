document.addEventListener('DOMContentLoaded', function() {

    // Seleciona os elementos (usando classes/IDs conforme seu HTML)
    const campoQr = document.querySelector('#campo-qr');
    const btnGerar = document.querySelector('#gerar-qr');
    const btnLimpar = document.querySelector('#limpar');
    const box = document.querySelector('.box');            // É classe, não ID!
    const divQrCode = document.querySelector('.qr-code');   // A div pai
    const downloadLink = document.querySelector('#download');

    // Verifica se os elementos existem
    if (!box) {
        console.error('Elemento .box não encontrado!');
        return;
    }

    // ========== FUNÇÃO GERAR ==========
    function gerarCodigoQr() {
        const texto = campoQr.value.trim();

        if (texto === '') {
            alert('Digite um texto ou URL!');
            return;
        }

        // Limpa a box
        box.innerHTML = '';

        // Gera o QR Code (biblioteca QRCode)
        try {
            new QRCode(box, {
                text: texto,
                width: 200,
                height: 200
            });
        } catch (e) {
            console.error('Erro ao gerar QR:', e);
            alert('Erro ao gerar QR Code. Verifique a biblioteca.');
            return;
        }

        // Exibe a div .qr-code (que contém o box e o download)
        if (divQrCode) {
            divQrCode.style.display = 'flex'; // ou 'block', conforme seu CSS
        }

        // Mostra o botão limpar
        if (btnLimpar) {
            btnLimpar.style.display = 'inline-block';
        }

        // Configura o link de download após a imagem ser inserida
        setTimeout(() => {
            const img = box.querySelector('img');
            if (img && downloadLink) {
                downloadLink.href = img.src;
                downloadLink.download = 'qrcode.png';
                downloadLink.style.display = 'inline-block';
            }
        }, 100);

        console.log('QR gerado para:', texto);
    }

    // ========== FUNÇÃO LIMPAR ==========
    function limparInput() {
        campoQr.value = '';
        box.innerHTML = '';
        if (divQrCode) {
            divQrCode.style.display = 'none'; // esconde a div
        }
        if (downloadLink) {
            downloadLink.href = '#';
            downloadLink.style.display = 'none';
        }
        if (btnLimpar) {
            btnLimpar.style.display = 'none';
        }
    }

    // ========== EVENT LISTENERS ==========
    btnGerar.addEventListener('click', gerarCodigoQr);
    btnLimpar.addEventListener('click', limparInput);

    // Opção: Enter no campo
    campoQr.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            gerarCodigoQr();
        }
    });

    // Inicializa com o botão limpar oculto e .qr-code oculto
    if (btnLimpar) btnLimpar.style.display = 'none';
    if (divQrCode) divQrCode.style.display = 'none';
    if (downloadLink) downloadLink.style.display = 'none';

});