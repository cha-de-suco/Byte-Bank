import { GrupoTransacao } from "./GrupoTransacao.js";
import { TipoTransacao } from "./TipoTransacao.js"
import { Transacao } from "./Transacao.js"

let saldo: number = JSON.parse(localStorage.getItem("saldo")) || [];

const transacoes: Transacao[] = JSON.parse(localStorage.getItem("transacoes") || "[]", (key: string, value: any) => {
    if (key === "data") {
        return new Date(value)
    }
    return value
})

function depositar(valor: number): void {
    if (valor > 0) {

        saldo += valor
        localStorage.setItem("saldo", saldo.toString())

    } else {
        alert("coloque um dinheirinho pelo menos..")
    }
}

function debitar(valor: number): void {
    if (saldo >= valor) {

        saldo -= valor
        localStorage.setItem("saldo", saldo.toString())

    } else {
        alert("dinheiro insuficiente na conta")
        throw new Error("sem dinheiro suficiente")
    }
}

export const contas = {
    getSaldo() {
        return saldo
    },

    getDataAcesso(): Date {
        return new Date()
    },

    getGrupoTranasacoes(): GrupoTransacao[] {
        const gruposTransacoes: GrupoTransacao[] = [];
        const listaTransacoes: Transacao[] = structuredClone(transacoes)
        const transacoesOrdendas: Transacao[] = listaTransacoes.sort((t1, t2) => t2.data.getTime() - t1.data.getTime())
        let labelAtualGrupoTransacao: string = "";

        for(let transacao of transacoesOrdendas) {
            let labelGrupoTransacao: string = transacao.data.toLocaleDateString("pt-br", {month: "long", year: "numeric"})

            if (labelAtualGrupoTransacao != labelGrupoTransacao) {
                labelAtualGrupoTransacao = labelGrupoTransacao;
                gruposTransacoes.push({
                    label: labelGrupoTransacao,
                    transacao: []
                })
             }
            
             gruposTransacoes.at(-1).transacao.push(transacao);

        }

        return gruposTransacoes
    },

    registrarTransacao(novaTransacao: Transacao): void {
        if (novaTransacao.tipoTransacao == TipoTransacao.DEPOSITO) {
            depositar(novaTransacao.valor)
        } else if (
            novaTransacao.tipoTransacao == TipoTransacao.TRANSFERENCIA ||
            novaTransacao.tipoTransacao == TipoTransacao.PAGAMENTO_DE_BOLETO
        ) {
            debitar(novaTransacao.valor)
        } else {
            throw new Error("que transação é essa aí menó?")
        }

        transacoes.push(novaTransacao)

        console.log(this.getGrupoTranasacoes())

        localStorage.setItem("transacoes", JSON.stringify(transacoes))
    }
}
