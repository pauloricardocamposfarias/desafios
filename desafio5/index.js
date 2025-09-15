let arr = [];
var sel = document.getElementById("sel");
var div2 = document.getElementById("div2");
var numInput = document.getElementById("num");

function adicionar() {
  var num = Number(numInput.value);

  if (num < 1 || num > 100) {
    window.alert("Erro: por favor, insira um número entre 1 e 100.");
    numInput.value = "";    
    return 0;
  }
  
  if (arr.includes(num)) {
    window.alert("Erro: este número já foi adicionado.");
    numInput.value = ""; 
    return 0;
  }

  arr.push(num);
  var n1 = document.createElement("option");
  n1.text = `Número ${num} adicionado.`;
  sel.appendChild(n1);

  numInput.value = "";

}

function finalizar() {
  if (arr.length === 0) {
    window.alert("ErroR: adicione números.");
    return 0;
  }
  
  div2.innerHTML = "";
  
  var total = arr.length;
  var maior = Math.max(...arr);
  var menor = Math.min(...arr);
  
  div2.innerHTML += `<p>Total de números cadastrados: ${total}.</p>`;
  div2.innerHTML += `<p>O maior número informado foi ${maior}.</p>`;
  div2.innerHTML += `<p>O menor número informado foi ${menor}.</p>`;
  
  var soma = arr.reduce((acc, curr) => acc + curr, 0);
  var media = soma / total;
  div2.innerHTML += `<p>A soma de todos os números é ${soma}.</p>`;
  div2.innerHTML += `<p>A média dos números é ${media.toFixed(2)}.</p>`;
}