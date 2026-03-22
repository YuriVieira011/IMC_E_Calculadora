$("#calcular").click(function(){
    let peso = parseFloat($("#peso").val());
    let altura = parseFloat($("#altura").val());
    //chamando a função calcular
    let imc = calcular(peso, altura);
    let resultado = classificar(peso, altura);
    //mostrando na interface
    $("#resultado").html("Altura: "+ altura + " ,Peso: " + peso + ", IMC: " + imc.toFixed(2) + ", Resultado: " + resultado);
});

function limpar(){
    $("#peso").val("");
    $("#altura").val("");
    $("#peso").focus();
    $("#resultado").html("Resultado: ");
}

function calcular(peso, altura){
    let imc = (peso / (altura * altura));

    return imc;

}

function classificar(peso, altura){
    let imc = peso / (altura * altura) ;
    let resultado;

    if (imc <= 18.5){
        resultado = "Magreza";
    }else if(imc >= 18.5 && imc <= 24.9){
        resultado = "Normal";
    }else if(imc >= 25 && imc <= 29.9){
        resultado = "Sobrepeso";
    }else if(imc >= 30 && imc <= 39.9){
        resultado = "Obesidade";
    }else if (imc >= 40){
        resultado = "Obesidade Grave";
    }else{
        resultado = "Erro";
    }
    
    return resultado;

}