$("#calcular").click(function(){
    let n1 = parseInt($("#n1").val());
    let n2 = parseInt($("#n2").val());
    let operacao = $("input[name='operacao']:checked").val();
    //chamando a função calcular
    let resultado = calcular(n1, n2, operacao);
    let resultadoIm_par = Impar_Par(n1);
    let resultadoPosi_Negativo = Positivo_Negativo(n1);
    //mostrando na interface
    $("#resultado").html("Resultado: " + resultado);
    $("#resultadoIm_par").html("Resultado: " + resultadoIm_par);
    $("#resultadoPosi_Negativo").html("Resultado: " + resultadoPosi_Negativo);
});

function limpar(){
    $("#n1").val("");
    $("#n2").val("");
    $("#n1").focus();
    $("input[name ='operacao']").prop("checked", false);
    $("#resultado").html("Resultado aparecerá aqui ");
    $("#resultadoIm_par").html("Resultado aparecerá aqui ");
    $("#resultadoPosi_Negativo").html("Resultado aparecerá aqui ");
}

function calcular(n1, n2, operacao){
    let resultado = 0;

    if(operacao == "soma"){
        resultado = n1 + n2;
    }else if(operacao == "sub"){
        resultado = n1 - n2;
    }else if(operacao == "div"){
        resultado = n1 / n2;
    }else{
        resultado = n1 * n2;
    }

    return resultado;

}

function Impar_Par(n1){
    let resultadoIm_par
    
    if((n1 % 2) == 0){
        resultadoIm_par = "Par";
    }else{
        resultadoIm_par = "Impar";
    }

    return resultadoIm_par;

}

function Positivo_Negativo(n1){

    if(n1 > 0){
        resultadoPosi_Negativo = "Positivo";
    }else{
        resultadoPosi_Negativo = "Negativo";
    }

    return resultadoPosi_Negativo;
}

/* switch (operacao) {
    case "soma":
        resultado = n1 + n2;
        break;
    case "sub":
        resultado = n1 - n2;
        break;
} */