let n1 = document.getElementById('numero1')
let n2 = document.getElementById('numero2')
let res = document.getElementById('resultado')
let historico = document.getElementById('historico')

function adicionarAoHistorico(operacao, resultado) {
    // O método trim remove espaços em branco do início e do final de uma string
    if (historico.innerHTML.trim() === "Nenhum cálculo realizado.") {
        historico.innerHTML = "";
    }

    // innerHTML é uma propriedade do JS usada para ler ou alterar o conteúdo HTML dentro de um elemento específico no DOM
    historico.innerHTML += `${operacao} = ${resultado} <br>`;
}

function somar() {
    res.value = Number(n1.value) + Number(n2.value);
    adicionarAoHistorico(`${n1.value} + ${n2.value}`, res.value);
}

function subtrair() {
    res.value = Number(n1.value) - Number(n2.value)
    adicionarAoHistorico(`${n1.value} - ${n2.value}`, res.value);
}

function multiplicar() {
    res.value = Number(n1.value) * Number(n2.value)
    adicionarAoHistorico(`${n1.value} x ${n2.value}`, res.value);
}

function dividir() {
    if (Number(n2.value) != 0) {
        res.value = Number(n1.value) / Number(n2.value)
        adicionarAoHistorico(`${n1.value} / ${n2.value}`, res.value);
    } else {
        alert("Número Inválido");
    }
}

function potencia() {
    res.value = Math.pow(Number(n1.value), Number(n2.value));
    adicionarAoHistorico(`${n1.value} ^ ${n2.value}`, res.value);
}

function raizQuadrada() {
    if (Number(n1.value) >= 0) {
        // O Math.sqrt calcula e retorna a raiz quadrada
        res.value = (Math.sqrt(Number(n1.value))).toFixed(2);
        // toFixed(2) arredonda para duas casas decimais
        adicionarAoHistorico(`√${n1.value}`, res.value);
    } else {
        alert("Não existe raiz de número negativo nos Reais");
    }
}

function limpar() {
    n1.value = ''
    n2.value = ''
    res.value = ''
    historico.innerHTML = ''
}