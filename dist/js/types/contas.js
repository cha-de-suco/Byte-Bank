import { TipoTransacao } from "./TipoTransacao.js";
let saldo = JSON.parse(localStorage.getItem("saldo")) || [];
const transacoes = JSON.parse(localStorage.getItem("transacoes") || "[]", (key, value) => {
    if (key === "data") {
        return new Date(value);
    }
    return value;
});
function depositar(valor) {
    if (valor > 0) {
        saldo += valor;
        localStorage.setItem("saldo", saldo.toString());
    }
    else {
        alert("coloque um dinheirinho pelo menos..");
    }
}
function debitar(valor) {
    if (saldo >= valor) {
        saldo -= valor;
        localStorage.setItem("saldo", saldo.toString());
    }
    else {
        alert("dinheiro insuficiente na conta");
        throw new Error("sem dinheiro suficiente");
    }
}
export const contas = {
    getSaldo() {
        return saldo;
    },
    getDataAcesso() {
        return new Date();
    },
    getGrupoTranasacoes() {
        const gruposTransacoes = [];
        const listaTransacoes = structuredClone(transacoes);
        const transacoesOrdendas = listaTransacoes.sort((t1, t2) => t2.data.getTime() - t1.data.getTime());
        let labelAtualGrupoTransacao = "";
        for (let transacao of transacoesOrdendas) {
            let labelGrupoTransacao = transacao.data.toLocaleDateString("pt-br", { month: "long", year: "numeric" });
            if (labelAtualGrupoTransacao != labelGrupoTransacao) {
                labelAtualGrupoTransacao = labelGrupoTransacao;
                gruposTransacoes.push({
                    label: labelGrupoTransacao,
                    transacao: []
                });
            }
            gruposTransacoes.at(-1).transacao.push(transacao);
        }
        return gruposTransacoes;
    },
    registrarTransacao(novaTransacao) {
        if (novaTransacao.tipoTransacao == TipoTransacao.DEPOSITO) {
            depositar(novaTransacao.valor);
        }
        else if (novaTransacao.tipoTransacao == TipoTransacao.TRANSFERENCIA ||
            novaTransacao.tipoTransacao == TipoTransacao.PAGAMENTO_DE_BOLETO) {
            debitar(novaTransacao.valor);
        }
        else {
            throw new Error("que transação é essa aí menó?");
        }
        transacoes.push(novaTransacao);
        console.log(this.getGrupoTranasacoes());
        localStorage.setItem("transacoes", JSON.stringify(transacoes));
    }
};
