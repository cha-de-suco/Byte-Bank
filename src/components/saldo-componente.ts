import { FormatoData } from "../types/formatoData.js";
import { formatarMoeda, formatarDate } from '../util/formatters.js';
import { contas } from "../types/contas.js";

export const elementoSaldo = document.querySelector(".saldo-valor .valor") as HTMLElement;
export const elementoDataAcesso = document.querySelector(".block-saldo time")


if (elementoDataAcesso != null) {
    elementoDataAcesso.textContent = formatarDate(contas.getDataAcesso(), FormatoData.DIA_SEMANA_DIA_MES_ANO)
}

renderizarSaldo()
function renderizarSaldo(): void{
    if (elementoSaldo != null) {
        elementoSaldo.textContent = formatarMoeda(contas.getSaldo())
    }
}

export const SaldoComponent = {
    atualizar() {
        console.log(elementoSaldo)
        renderizarSaldo()
    }
}
