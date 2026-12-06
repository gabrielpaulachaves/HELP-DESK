const mod = require("../models/modfunc")
const mdsetor = require("../models/modsetor")
const {authc} = require("../helpers/auth")
const jwt = require("jsonwebtoken")

function validar(valor, http){
    const colunas = valor

    if(http == "post"){
        async function auth(req, res, next) {
            const body = req.body
                const newfun = {}
            try{

                if(!("nome" in body) || !("usuario" in body) || !("senha" in body) || !("funcao" in body) || !("setor_id" in body)){
                    return res.status(400).json({mensagem: "Há um campo em falta"})
                }
                        //para cada propriedade no objeto body
                for(const key in body){
                    
                    if(!colunas.includes(key)){
                        return res.status(400).json({mensagem: "um campo não permitido foi adicionado"})
                    }

                    //verificacao dos campos strings
                    if(key == "nome" || key == "usuario" || key == "senha" || key == "funcao"){
                        if(typeof(body[key]) == "string"){
                            if(body[key].trim() == ""){
                                return res.status(400).json({mensagem: "Há um campo vazio"})
                            }
                            if(key == "usuario"){
                                if(body[key].length < 12 ||  body[key].length > 30){
                                    return res.status(400).json({mensagem: "Só é permitido o mínimo de 12 caracteres e o máximo de 30 caracteres para o campo usuario"})
                                }else{
                                    newfun[key] = body[key]
                                }
                            }else if(key == "senha"){
                                if(body[key].length < 8 ||  body[key].length > 20){
                                    return res.status(400).json({mensagem: "Só é permitido o mínimo de 8 caracteres e o máximo de 20 caracteres para senhas"})
                                }else{
                                    newfun[key] = body[key]
                                }
                            }else{
                                    newfun[key] = body[key]
                                }
                        }else{
                            return res.status(400).json({mensagem: "Um campo possui tipagem inválida"})
                        }
                    }

                    //verificacao do campo setor_id
                    if(key == "setor_id"){
                        if(typeof(body[key]) == "object" ||typeof(body[key]) == "boolean"){
                         return res.status(400).json({mensagem: "Tipagem de setor inválida"})
                        }

                        const setor_id = Number(body[key])
                        if(isNaN(setor_id)){
                            return res.status(400).json({mensagem: "o ID do setor deve ser número"})
                        }else if(!setor_id){
                            return res.status(400).json({mensagem: "Setor não existe"})
                        }else if(!Number.isInteger(setor_id)){
                            return res.status(400).json({mensagem: "ID do setor deve ser inteiro"})
                        }else{
                               newfun[key] = body[key]  
                        }
                    }                   
                }
                req.newfun = newfun
                
                next()
            }catch(err){
                res.status(500).json({mensagem: "Erro interno"})
                console.log(err)
            }
        }
        return auth
    }
        if(http == "login"){
        async function auth(req, res, next) {
            const body = req.body
            const loginfun = {}
            try{

                if(!("usuario" in body) || !("senha" in body)){
                    return res.status(400).json({mensagem: "Há um campo em falta"})
                }

                for(const key in body){

                    if(!colunas.includes(key)){
                        return res.status(400).json({mensagem: "um campo não permitido foi adicionado"})
                    }

                    if(typeof(body[key]) == "string"){
                        if(body[key].trim() == ""){
                            return res.status(400).json({mensagem: "Há um campo vazio"})
                        }else{
                            loginfun[key] = body[key]
                        }
                    }else{
                        return res.status(400).json({mensagem: "Um campo possui tipagem inválida"})
                    }
                }
                req.loginfun = loginfun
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

            const body = req.body
            const attfun = {}
            
           try{
            const funcionarioexiste = await mod.findOne({where: {idfuncionario: req.params.id}})
            if(!funcionarioexiste){
               return res.status(404).json({mensagem: "Funcionário não existe"})
            }
            
            
            for (const key in body) {
                if(!colunas.includes(key)){
                    return res.status(400).json({mensagem:"Campo não existente adicionado"})
                }

                if(key == "nome" || key == "senha"){
                    if(typeof(body[key]) == "string"){
                        if(body[key].trim() == ""){
                            return res.status(400).json({mensagem:"Campo vazio. Certifique-se de remover do formulário um campo que você não deseja atualizar"})
                        }
                        if(key == "nome"){
                                if(body[key].length > 255){
                                    return res.status(400).json({mensagem: "Máxima atingida"})
                                }else{
                                    attfun[key] = body[key]
                                }
                            }
                            if(key == "senha"){
                                if(body[key].length < 8 ||  body[key].length > 20){
                                    return res.status(400).json({mensagem: "Só é permitido o mínimo de 8 caracteres e o máximo de 20 caracteres"})
                                }else{
                                    attfun[key] = await authc(body[key])
                                }
                                }
                    }else{
                        return res.status(400).json({mensagem:"Valores não permitidos foram adicionados"})
                    }}
                 
            }
            req.attfun = attfun
            next()
           }catch(err){
            res.status(500).json({mensagem: "Erro interno"})
            console.log(err)
           }
        }
         return auth
    }else{
       throw new Error("HTTP indefinido");
       
    }
}

async function verify(req, res, next) {
   try{
            const bearer = req.headers.authorization
            const token3 = bearer.split(" ")
            const autorizacao = await jwt.verify(token3[1], process.env.SECRET) //se for valido, ele retorna o payload decodificado
            req.iddousuario = autorizacao.id
               next()           
   }catch(err){
    console.log(err)
      return res.status(401).json({mensagem:"Não autorizado"})
   }
}
async function isigual(req, res, next) {
        try{
            if(req.iddousuario === Number(req.params.id)){
                next()
            }else{
                return res.status(403).json({mensagem:"Não foi permitido alterar esse usuário"})
            }
        }catch(err){
            return res.status(401).json({mensagem:"Não autorizado"})
        }
}

async function isadmin(req, res, next){
   try{
      const iddofuncionario = req.iddousuario 
         const funcionario = await mod.findOne({where: {idfuncionario: iddofuncionario}, include:{model: mdsetor, attributes: ["setor"]}})

         if(!funcionario) return res.status(400).json({mensagem:"Usuário não existe"})
         if(!process.env.SETOR_ADM) return res.status(400).json({mensagem:"Variável de ambiente não definida"})
            
         else if(funcionario.setor.dataValues.setor == process.env.SETOR_ADM){
            next()
         }else{
            return res.status(403).json({mensagem:"você não tem permissão para fazer isso"})
         }
   }catch(err){
      console.log(err)
      return res.status(500).json({mensagem:"erro interno"})
      
   }
   
}

module.exports = {validar, verify, isigual, isadmin}

