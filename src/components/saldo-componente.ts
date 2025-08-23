import { FormatoData } from "../types/formatoData.js";
import { formatarMoeda, formatarDate } from '../util/formatters.js';

export let saldo = 3000;

export const elementoSaldo = document.querySelector(".saldo-valor .valor") as HTMLElement;
export const elementoDataAcesso = document.querySelector(".block-saldo time")


if (elementoDataAcesso != null) {
    const dataAcesso:Date = new Date()
    elementoDataAcesso.textContent = formatarDate(dataAcesso, FormatoData.DIA_SEMANA_DIA_MES_ANO)
}

export function getSaldo() {
    return saldo;
}

atualizaSaldo(saldo)

export function atualizaSaldo(novoSaldo: number): void{
    if (elementoSaldo != null) {
        elementoSaldo.textContent = formatarMoeda(novoSaldo)
    }
}
