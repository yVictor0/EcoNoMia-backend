function criar_Erros(status, mensage, detalhe){
    const erro = new Error(mensage)
    erro.status = status
    erro.detalhe = detalhe
    return erro
}


module.exports = criar_Erros