function calcular(event) {
    event.preventDefault();

 let alcoolPrice = parseFloat(document.getElementById("ethanolPrice").value.replace(",", "."));
 let gasolinaPrice = parseFloat(document.getElementById("gasolinePrice").value.replace(",", "."));
 let contentResult = document.getElementById("resultSection");
 let resultText = document.getElementById("resultText");
 let resultEthanol = document.getElementById("resultEthanol");
 let resultGasoline = document.getElementById("resultGasoline");

 if (isNaN(alcoolPrice) || isNaN(gasolinaPrice) || alcoolPrice <= 0 || gasolinaPrice <= 0) {
     alert("Por favor, insira preços válidos para ambos os combustíveis.");
     return;

    }
    else {
        let calculo = (alcoolPrice / gasolinaPrice).toFixed(2);
        console.log(calculo);
    }

    const isEthanolBetter = (alcoolPrice / gasolinaPrice) < 0.7;




    resultText.textContent = isEthanolBetter ? "Compensa usar Etanol:" : "Compensa usar Gasolina:";
    resultEthanol.textContent = `Álcool: R$ ${alcoolPrice.toFixed(2)}`;
    resultGasoline.textContent = `Gasolina: R$ ${gasolinaPrice.toFixed(2)}`;

if (isEthanolBetter) {
    resultEthanol.style.color = "green";
    resultGasoline.style.color = "red";
} else {
    resultEthanol.style.color = "red";
    resultGasoline.style.color = "green";
}

    contentResult.classList.remove("hidden");
}