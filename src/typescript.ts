//Arrays
let array: number[] = [21, 2, 32] //arrays do tipo number só recebem numeros

//aqui temos tipos personalizados(Alias) basicamente a gente especifica como deve ser a estrutura de um objeto
type TransacaoExemplo = {
    tipoTransacao: string,
    valor: number,
    data: Date,
}

//esse aqui é o enum, ele especifica o tipo de valor de vai dentro do um objeto do tipo alias, util para quando uma instancia pode receber varios valores
enum tipoTransacaoExemplo {
    DEPOSITO = "Depósito",
    TRANSFERENCIA = "Transaferência",
    PAGAMENTO_DE_BOLETO = "Pagamento de boleto"
}

const novaTransacao: TransacaoExemplo = {
    tipoTransacao: tipoTransacaoExemplo.DEPOSITO,
    valor: 25,
    data: new Date(),
    //puta: "" //ele da erro porque não tem esse tipo de valor de criado
}