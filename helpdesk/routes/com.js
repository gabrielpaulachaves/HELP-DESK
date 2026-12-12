const express = require("express")
const router = express.Router()
const mod = require("../models/modcom")
const {validar, verify, isigual} = require("../middlewares/middleUser")
const mdticket = require("../models/modticket")
const mdsetor = require("../models/modsetor")
const modfun = require("../models/modfunc")


router.get("/:id", verify, async(req, res)=>{
    try{
        const idticket = req.params.id
        const ticket = await mdticket.findOne({where: {idticket: idticket}, include: {model: modfun, as:"relator"}})
        const vendocomentarios = await mod.findAll({where: {ticket_id: idticket}})
        const registradordoticket = await mod.findOne({where: {ticket_id: idticket}, include:{model: mdticket, attributes:["relator_id"]}})
        const iddofuncionario = req.iddousuario   

        const funcionario = await modfun.findOne({where:{idfuncionario: iddofuncionario}, include:{model: mdsetor, attributes:["setor"]}})

        console.log(`segue`)
        console.log(registradordoticket)

    if(!funcionario) return res.status(404).json({mensagem:"Usuário não existe"})

    if(funcionario.setor.dataValues.setor != process.env.SETOR_ADM){
        if(registradordoticket.ticket_id.dataValues.relator_id != iddofuncionario){
            return res.status(403).json({mensagem: "você não tem autorização para ver os comentários desse ticket"})
        }else{
           return res.status(200).json(vendocomentarios)
        }     
    }


    }
    catch(err){
        
        console.log(err)
        return res.status(500).json({mensagem: "erro interno"})
    }
})


module.exports = router


