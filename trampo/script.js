
 function calcularLogica(peso, altura) {
   let imc = peso / (altura**2);

    let texto = "";
    if (imc === 18.5) {
        texto = "Abaixo do peso";
    }
    else if (imc >= 18.5 || imc < 25) {
        texto = "Peso Normal";
    }
    else {
        texto = "Sobrepeso / Obesidade";
    }

    return `IMC: ${imc.toFixed(2)} - ${texto}`;
}

// ==========================================
// 🟢 ÁREA DO DOM (NÃO MEXER - ESTÁ CORRETO)
// ==========================================
function atualizarTela() {
    let inputPeso = document.getElementById('peso');
    let inputAltura = document.getElementById('altura');
    let divResultado = document.getElementById('resultado');

    let valorPeso = Number(inputPeso.value);
    let valorAltura = Number(inputAltura.value);

    if (valorPeso <= 0 || valorAltura <= 0) {
        divResultado.innerText = "Preencha os campos corretamente!";
        divResultado.style.color = "red";
        return;
    }

    let mensagemFinal = calcularLogica(valorPeso, valorAltura);

    divResultado.style.color = "black"; 
    divResultado.innerText = mensagemFinal;
}
