function validar(valor, http){
    const colunas = valor

    if(http == "post"){
        async function auth(req, res, next) {
            const body = req.body
            const newcom = {}
            try{

                if(!("comentario" in body)){
                    return res.status(400).json({mensagem: "Há um campo em falta"})
                }

                for(const key in body){

                    if(!colunas.includes(key)){
                        return res.status(400).json({mensagem: "um campo não permitido foi adicionado"})
                    }

                    if(typeof(body[key]) == "string"){
                        if(body[key].trim() == ""){
                            return res.status(400).json({mensagem: "Há um campo vazio"})
                        }
                        if(body[key].length > 1000){
                            return res.status(400).json({mensagem: "O comentário pode ter no máximo 1000 caracteres"})
                        }
                        newcom[key] = body[key]
                    }else{
                        return res.status(400).json({mensagem: "Um campo possui tipagem inválida"})
                    }
                }
                req.newcom = newcom
                next()
            }catch(err){
                res.status(500).json({mensagem: "Erro interno"})
                console.log(err)
            }
        }
        return auth
    }else{
        throw new Error("HTTP indefinido")
    }
}

module.exports = validar