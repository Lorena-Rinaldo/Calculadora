// ----------------
// Selecionar os elementos da página
// ----------------
const n1 = document.getElementById('numero1')
const n2 = document.getElementById('numero2')
const res = document.getElementById('resultado')
const historico = document.getElementById('historico')

let historicoOperacoes = JSON.parse(localStorage.getItem('historicoOperacoes')) || [];

// ----------------
// Função para atualizar a tela do histórico
// ----------------
function atualizarTela() {
    historico.innerHTML = "";

    if (historicoOperacoes.length === 0) {
        historico.innerHTML = "Nenhum cálculo realizado.";
        return;
    }

    historicoOperacoes.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        historico.appendChild(li);
    });
}

atualizarTela();

// ----------------
// Função para savar no localStorage
// ----------------
function salvarHistorico() {
    localStorage.setItem('historicoOperacoes', JSON.stringify(historicoOperacoes));
}

// ----------------
// Função para adicionar uma operação ao histórico
// ----------------
function adicionarAoHistorico(operacao, resultado) {
    const novoCalculo = `${operacao} = ${resultado}`;
    historicoOperacoes.push(novoCalculo);

    salvarHistorico();

    atualizarTela();
}


// ----------------
// Funções para somar os números
// ---------------- 
function somar() {
    res.value = Number(n1.value) + Number(n2.value);
    adicionarAoHistorico(`${n1.value} + ${n2.value}`, res.value);
}

// -----------------
// Função para subtrair os números
// -----------------
function subtrair() {
    res.value = Number(n1.value) - Number(n2.value)
    adicionarAoHistorico(`${n1.value} - ${n2.value}`, res.value);
}

// -----------------
// Função para multiplicar os números
// -----------------
function multiplicar() {
    res.value = Number(n1.value) * Number(n2.value)
    adicionarAoHistorico(`${n1.value} x ${n2.value}`, res.value);
}

// -----------------
// Função para dividir os números
// -----------------
function dividir() {
    if (Number(n2.value) != 0) {
        res.value = Number(n1.value) / Number(n2.value)
        adicionarAoHistorico(`${n1.value} / ${n2.value}`, res.value);
    } else {
        alert("Número Inválido");
    }
}

// -----------------
// Função para calcular a potência
// -----------------
function potencia() {
    res.value = Math.pow(Number(n1.value), Number(n2.value));
    adicionarAoHistorico(`${n1.value} ^ ${n2.value}`, res.value);
}

// -----------------
// Função para calcular a raiz quadrada
// -----------------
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

// -----------------
// Função para limpar os campos e o histórico
// -----------------
function limparHistorico() {
    n1.value = "";
    n2.value = "";
    res.value = "";
    historicoOperacoes = [];
    localStorage.removeItem('historicoOperacoes');
    atualizarTela();
}