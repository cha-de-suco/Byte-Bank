//Arrays
let array = [21, 2, 32]; //arrays do tipo number só recebem numeros
//esse aqui é o enum, ele especifica o tipo de valor de vai dentro do um objeto do tipo alias, util para quando uma instancia pode receber varios valores
var tipoTransacaoExemplo;
(function (tipoTransacaoExemplo) {
    tipoTransacaoExemplo["DEPOSITO"] = "Dep\u00F3sito";
    tipoTransacaoExemplo["TRANSFERENCIA"] = "Transafer\u00EAncia";
    tipoTransacaoExemplo["PAGAMENTO_DE_BOLETO"] = "Pagamento de boleto";
})(tipoTransacaoExemplo || (tipoTransacaoExemplo = {}));
const novaTransacao = {
    tipoTransacao: tipoTransacaoExemplo.DEPOSITO,
    valor: 25,
    data: new Date(),
    //puta: "" //ele da erro porque não tem esse tipo de valor de criado
};
