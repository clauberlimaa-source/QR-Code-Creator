// SELEÇÃO DOS ELEMENTOS DOM
let btnGerar = document.querySelector("#gerar-qr"); // Seleciona o botão que tem o id="gerar-qr" e guarda na variável btnGerar. É ele que o usuário vai clicar para criar o QR Code.
let box = document.querySelector(".box"); // Seleciona o elemento HTML com a classe box. É dentro dele (um <div>) que a biblioteca de QR Code vai desenhar a imagem ou o canvas
let divQrCode = document.querySelector(".qr-code"); // Seleciona o elemento HTML com a classe qr-code


divQrCode.style.display = "none";  // <--- LINHA CRUCIAL define o estilo display da divQrCode como none, fazendo com que ela fique invisível assim que a página carrega.

// FUNÇÃO PARA GERAR O QRCODE
function gerarCodigoQr() {
    let campoQr = document.querySelector("#campo-qr").value.trim(); // seleciona o que foi digitado no campo qr, e guarda na variavel campo-qr, retira os espacos (trim)

    btnLimpar.style.display = "inline-block"; //apagar o Digite um texto ou URL

    if (campoQr === "") {
        alert("Digite um texto ou URL!"); // se o campo for vazio dar um alerta
        return;
    }

    // Limpa a box
    box.innerHTML = "";

    // Gera o QR Code na box
    new QRCode(box, {
        text: campoQr,
        width: 200,
        height: 200,
    });

    setTimeout(() => {
    const img = box.querySelector("img");
    const download = document.querySelector("#download");
    if (img && download) {
        download.href = img.src;
        download.download = "qrcode.png";
        download.style.display = "inline-block"; // se estiver oculto
    }
}, 100);

    // ⬇️ DEPOIS DE GERAR, MOSTRA A DIV
    divQrCode.style.display = "flex"; // ou "block", como preferir

    

    console.log("QR Code gerado para:", campoQr);
}

    function limparinp() {
    document.getElementById('campo-qr').value = "";
    box.innerHTML = "";
    divQrCode.style.display = "none";
    
    const download = document.querySelector("#download");
    if (download) download.href = "#";
    
    btnLimpar.style.display = "none";
}

btnGerar.addEventListener("click", gerarCodigoQr);

let btnLimpar = document.querySelector("#limpar");

btnLimpar.addEventListener('click', limparinp);









