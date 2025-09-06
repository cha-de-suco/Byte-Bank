import { contas } from "../types/contas.js";
import { SaldoComponent } from "./saldo-componente.js";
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
    const novaTransacao = {
        tipoTransacao: tipoTransacao,
        valor: valor,
        data: data
    };
    contas.registrarTransacao(novaTransacao);
    SaldoComponent.atualizar();
    console.log(novaTransacao);
    elementoFormulario.reset();
});
