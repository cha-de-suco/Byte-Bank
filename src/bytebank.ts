let saldo = 3000


const elementoSaldo = document.querySelector(".saldo-valor .valor") as HTMLElement
if (elementoSaldo != null) {
    elementoSaldo.textContent = saldo.toString()
}

const elementoFormulario = document.querySelector(".block-nova-transacao form") as HTMLFormElement

elementoFormulario.addEventListener("submit", (event) => {
    event.preventDefault();
    if(!elementoFormulario.checkValidity()) {
        alert("tem coisa errada no formulario aí")
    }

    const inputTipoTransacao = document.getElementById("tipoTransacao") as HTMLSelectElement
    const inputValor = document.getElementById("valor") as HTMLInputElement
    const inputData = document.getElementById("data") as HTMLInputElement

    let tipoTransacao:string = inputTipoTransacao.value
    let valor:number = inputValor.valueAsNumber
    let data: Date = new Date(inputData.value)


    if (tipoTransacao == "Depósito") {
        saldo += valor
    } else if (tipoTransacao == "Transferência" || "Pagamento de Boleto") {
        saldo -= valor
    } else {
        alert("Não aceitamos esse tipo de transação aqui não!")
    }

    elementoSaldo.textContent = saldo.toString()

    const novaTransacao = {
        tipoTransacao: tipoTransacao,
        valor: valor,
        data: data
    }

    console.log(novaTransacao)
    elementoFormulario.reset()
})