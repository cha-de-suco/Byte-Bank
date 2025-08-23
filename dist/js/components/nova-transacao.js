import { TipoTransacao } from "../types/TipoTransacao.js";
import { getSaldo } from "./saldo-componente.js";
import { atualizaSaldo } from "./saldo-componente.js";
const elementoFormulario = document.querySelector(".block-nova-transacao form");
elementoFormulario.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!elementoFormulario.checkValidity()) {
        alert("tem coisa errada no formulario aí");
    }
    const inputTipoTransacao = document.getElementById("tipoTransacao");
    const inputValor = document.getElementById("valor");
    const inputData = document.getElementById("data");
    let tipoTransacao = inputTipoTransacao.value;
    let valor = inputValor.valueAsNumber;
    let data = new Date(inputData.value);
    let saldo = getSaldo();
    if (tipoTransacao == TipoTransacao.DEPOSITO) {
        saldo += valor;
    }
    else if (tipoTransacao == TipoTransacao.TRANSFERENCIA || TipoTransacao.PAGAMENTO_DE_BOLETO) {
        saldo -= valor;
    }
    else {
        alert("Não aceitamos esse tipo de transação aqui não!");
    }
    atualizaSaldo(saldo);
    const novaTransacao = {
        tipoTransacao: tipoTransacao,
        valor: valor,
        data: data
    };
    console.log(novaTransacao);
    elementoFormulario.reset();
});
