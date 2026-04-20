alert ("Seja bem vindo(a) à calculadora de IMC!");

let dnv = 1;

while(dnv == 1){
    let peso = parseFloat(prompt("Informe o seu peso."));
    let altura = parseFloat(prompt("Informe a sua altura"));

    let calc = peso / (altura * altura);

    if(calc < 18.5){
        alert(`IMC: ${calc.toFixed(2)}. Você está abaixo do peso.`);
    }else if(calc >= 18.5 && calc <= 24.9){
        alert(`IMC: ${calc.toFixed(2)}. Você está com o peso normal.`);
    }else if(calc >= 25 && calc <= 29.9){
        alert(`IMC: ${calc.toFixed(2)}. Você está com sobrepeso.`);
    }else if(calc >= 30 && calc <= 34.9){
        alert(`IMC: ${calc.toFixed(2)}. Você está com obesidade grau 1.`);
    }else if(calc >= 35 && calc <= 39.9){
        alert(`IMC: ${calc.toFixed(2)}. Você está com obesidade grau 2.`);
    }else if(calc >= 40){
        alert(`IMC: ${calc.toFixed(2)}. Você está com obesidade mórbida.`);
    }

    dnv = parseInt(prompt (`Gostaria de realizar outro cálculo? [1] SIM / [2] NÃO.`));

    if(dnv == 2){
        alert("Calculadora encerrada.");
        break;
    }
}