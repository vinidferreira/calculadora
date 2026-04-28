
//          VARIAVEIS NUMERAIS
let ValorA = document.getElementById("numA");
let ValorB = document.getElementById("numB");
//          VARIAVEIS DE BOTÕES
let bntadicao = document.getElementById("bnt-adicao");
let bntsubtracao = document.getElementById("bnt-subtracao");
let bntmultiplicacao = document.getElementById("bnt-multiplicacao");
let bntdivisao = document.getElementById("bnt-divisao");
//          VARIAVEL DE RESULTADO
let resultadoadicao = Number(ValorA.value) + Number(ValorB.value); 
let resultadosubtracao = Number(ValorA.value) - Number(ValorB.value);
let resultadomultiplicacao = Number(ValorA.value) * Number(ValorB.value);
let resultadodivisao = Number(ValorA.value) / Number(ValorB.value);
//          RESULTADO NA TELA
bntadicao.onclick = function(){
    alert(resultadoadicao)
}
bntsubtracao.onclick = function(){
    alert(resultadosubtracao)
}   
bntmultiplicacao.onclick = function(){
    alert(resultadomultiplicacao)
}
bntdivisao.onclick = function(){
    alert(resultadodivisao)
}
