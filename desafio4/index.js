function calculando() {
    var num = document.getElementById("número");
    var select = document.getElementById("opções");
    var op1 = document.getElementById("op1");
    var num = Number(num.value);
    select.innerHTML = "";
    if (!num) {
        window.alert("Digite um número. ");
    }
    for (var i = 0; i <= 10; i = i + 1) {
        var opp = document.createElement("option");
        resultadomultiplicação = num * i;
        opp.innerHTML = `${num} x ${i} = ${resultadomultiplicação}`;
        select.appendChild(opp);
    }
    op1.remove();
    return 0;
}
