const express = require("express")
const router = express.Router()
const mod = require("../models/modcom")
const validar = require("../middlewares/middleCom")
const {verify} = require("../middlewares/middleUser")
const mdticket = require("../models/modticket")
const mdsetor = require("../models/modsetor")
const modfun = require("../models/modfunc")
const control = require("../controller/conComentario")


router.get("/:id", verify, async(req, res)=>{
    try{
        const iddofuncionario = req.iddousuario 
        const idticket = req.params.id
        const ticket = await mdticket.findOne({where: {idticket: idticket}})

        const vendocomentarios = await mod.finAll({where: {ticket_id: idticket}, attributes: ["escritor_id","comentario"], include: {model: modfun, attributes: ["idfuncionario","nome"]}})

        const obj = {}
      const comentarios = vendocomentarios.map((com)=>{
            obj.nome = com.dataValues.funcionario.dataValues.nome
            obj.comentario = com.dataValues.comentario
       })


        const funcionario = await modfun.findOne({where:{idfuncionario: iddofuncionario}, include:{model: mdsetor, attributes:["setor"]}})

    if(!funcionario) return res.status(401).json({mensagem:"Usuário não existe"})

        if(!ticket){
            return res.status(404).json({mensagem: "Ticket não existe"})
        }else{
             if(funcionario.setor.dataValues.setor != process.env.SETOR_ADM){
        if(ticket.relator_id != iddofuncionario){
            return res.status(403).json({mensagem: "você não tem autorização para ver os comentários desse ticket"})
        }else{
           return res.status(200).json({})
        }    
    }else{  
            console.log(obj)
           return res.status(200).json({})
        } 
        }
    }
    catch(err){
        
        console.log(err)
        return res.status(500).json({mensagem: "erro interno"})
    }
})

router.post("/:id", verify, validar(["comentario"], "post"), control.comentar)


module.exports = router


