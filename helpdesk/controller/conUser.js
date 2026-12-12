const mod = require("../models/modfunc")
const {authc, comparar, tjwt} = require("../helpers/auth")


const cadastrar = async(req, res)=>{
    try{
        const newfun = await req.newfun
        const senha = await authc(newfun.senha)

        
    const novofun = await mod.create({
        nome: newfun.nome,
        usuario: newfun.usuario,
        senha: senha,
        funcao: newfun.funcao,
        setor_id: newfun.setor_id
    })
    
    res.status(201).json({id: novofun.idfuncionario, usuario: novofun.usuario})
    }catch(err){
         res.status(500).json({mensagem: "erro interno por parte da configuração"}) 
       console.log(err)
    }
}

const login = async(req, res)=>{
    try{
        const trylogin = req.loginfun
        
        const buscandonobanco = await mod.findOne({
            where: {
                usuario: trylogin.usuario               
            }                      
        }) 

        if(!buscandonobanco){
            return res.status(401).json({mensagem:"usuario ou senha errado"})
        }else{
            const autenticado = await comparar(trylogin.senha ,buscandonobanco.senha)

        if(autenticado == false){
            return res.status(401).json({mensagem:"usuario ou senha errado"})
        }else{
            const jwt = await tjwt(buscandonobanco.idfuncionario)
            //console.log(req.headers.authorization)
            return res.status(200).json({mensagem:"Autenticado com sucesso", token:jwt})  
                
        }
        } 
    }catch(err){
         res.status(500).json({mensagem: "erro interno por parte da configuração"}) 
       console.log(err)
    }
}

const alterar = async(req, res)=>{
    try{
        const id = req.params.id
        const attfun = req.attfun
        
        if(attfun.senha){
            attfun["senha"] = await authc(attfun.senha)
        }
        await mod.update(attfun, {where: {idfuncionario: id}})
        return res.status(204).send()  

    }catch(err){
       res.status(500).json({mensagem: "erro interno por parte da configuração"}) 
       console.log(err) 
    }
}

module.exports = {
    cadastrar, login, alterar
}
