const express = require("express")


function validar(valor, http){
    const colunas = valor

    if(http == "post"){
        async function auth(req, res, next) {
            const body = req.body
            const newtic = {}
            try{

                if(!("titulo" in body) || !("descricao" in body)){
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
                        if(key == "titulo" && body[key].length > 100){
                            return res.status(400).json({mensagem: "O título pode ter no máximo 100 caracteres"})
                        }
                        newtic[key] = body[key]
                    }else{
                        return res.status(400).json({mensagem: "Um campo possui tipagem inválida"})
                    }
                }
                req.newtic = newtic
                next()
            }catch(err){
                res.status(500).json({mensagem: "Erro interno"})
                console.log(err)
            }
        }
        return auth
    }

    if(http == "patch"){
        async function auth(req, res, next) {
            try{
            const body = req.body
            const attick = {}
            if(!("status" in body)){
                 return res.status(400).json({mensagem: "campo de status em falta"})
            }
            for(const key in body){
                if(!colunas.includes(key)){
                        return res.status(400).json({mensagem: "um campo não permitido foi adicionado"})
                    }
                if(key == "status"){
                    if(typeof(body[key]) == "string"){
                        if(body[key].trim() == ""){
                            return res.status(400).json({mensagem: "campo vazio"})
                        }
                        if(!(body[key] == "aberto") && !(body[key] == "em andamento") && !(body[key] == "solucionado")){
                            return res.status(400).json({mensagem: "status não permitido"})
                        }
                            attick[key] = body[key]    
                    }else{
                        return res.status(400).json({mensagem: "status possui tipagem inválida"})
                    }
                }
            }
            req.attick = attick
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