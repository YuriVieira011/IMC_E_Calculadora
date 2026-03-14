$("#calcular").click(function(){
    let peso = parseFloat($("#peso").val());
    let altura = parseFloat($("#altura").val());
    //chamando a função calcular
    let imc = calcular(peso, altura);
    let resultado2 = classificar(peso, altura);
    //mostrando na interface
    $("#resultado").html("IMC: " + imc.toFixed(2) + ", Resultado: " + resultado2);
});

function limpar(){
    $("#peso").val("");
    $("#altura").val("");
    $("#peso").focus();
    $("#resultado").html("Resultado: ");
}

function calcular(peso, altura){
    let imc = (peso / (altura * altura)) ;

    return imc;

}

function classificar(peso, altura){
    let imc = peso / (altura * altura) ;
    let resultado2;

    if (imc <= 18.5){
        resultado2 = "Magreza";
    }else if(imc >= 18.5 && imc <= 24.9){
        resultado2 = "Normal";
    }else if(imc >= 25 && imc <= 29.9){
        resultado2 = "Sobrepeso";
    }else if(imc >= 30 && imc <= 39.9){
        resultado2 = "Obesidade";
    }else if (imc >= 40){
        resultado2 = "Obesidade Grave";
    }else{
        resultado2 = "Erro";
    }
    
    return resultado2;

}