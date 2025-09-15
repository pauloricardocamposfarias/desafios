function contar () {
var inicio = document.getElementById("inicio")
var final = document.getElementById("final")
var passos = document.getElementById("passos")
var res = document.getElementById("preparando")
var inicio = Number(inicio.value)
var final = Number(final.value)
var passos = Number(passos.value)
res.innerHTML = ""
var seta ="➡️"
if ( passos == 0 || final == 0 || final <= inicio  || !final || !passos|| passos> final  ) {window.alert ("Error. Analise os valores novamente."); return 1;}
for (var i = inicio; i < final; i= i+passos ) { var num = document.createElement('span');
    num.innerHTML = seta + i
    res.appendChild(num)
    num.style.display = 'inline-block';
num.style.marginRight = '5px';
 }   








}
