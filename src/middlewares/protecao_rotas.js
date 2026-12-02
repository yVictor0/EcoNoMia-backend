function protecao_rotas(req, res, next){
    if(!req.user){
        return res.status(401).json({ erro: "NÃO AUTENTICADO", redirectTo: "/",})
    }

    if(req.user.role !== "API_DESENVOLVENDOR" )
        {return res.status(403).json({ erro: "LIBERADO APENAS P DESENVOLVEDOR", redirectTo: "/",})
        }
    return next()
}

module.exports = protecao_rotas