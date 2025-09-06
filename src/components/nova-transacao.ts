import { Transacao } from "../types/Transacao.js";
import { TipoTransacao } from "../types/TipoTransacao.js";
import { contas } from "../types/contas.js";
import { SaldoComponent } from "./saldo-componente.js";

const elementoFormulario = document.querySelector(".block-nova-transacao form") as HTMLFormElement

elementoFormulario.addEventListener("submit", (event) => {
    event.preventDefault();
    if(!elementoFormulario.checkValidity()) {
        alert("tem coisa errada no formulario aí")
    }

    const inputTipoTransacao = document.getElementById("tipoTransacao") as HTMLSelectElement
    const inputValor = document.getElementById("valor") as HTMLInputElement
    const inputData = document.getElementById("data") as HTMLInputElement

    let tipoTransacao: TipoTransacao = inputTipoTransacao.value as TipoTransacao
    let valor:number = inputValor.valueAsNumber
    let data: Date = new Date(inputData.value)
    

    const novaTransacao: Transacao = {
        tipoTransacao: tipoTransacao,
        valor: valor,
        data: data
    }

    contas.registrarTransacao(novaTransacao)
    SaldoComponent.atualizar()
    console.log(novaTransacao)
    elementoFormulario.reset()
})