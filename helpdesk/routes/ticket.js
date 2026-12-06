const express = require("express")
const router = express.Router()
const mod = require("../models/modticket")
const mdsetor = require("../models/modsetor")
const modfun = require("../models/modfunc")
const control = require("../controller/conTicket")
const {verify, isadmin} = require("../middlewares/middleUser")
const validar = require("../middlewares/middleTicket")


router.get("/", verify, async(req, res)=>{
    try{
    const iddofuncionario = req.iddousuario   
    const funcionario = await modfun.findOne({where:{idfuncionario: iddofuncionario}, attributes: ["nome", "usuario", "funcao"], include:{model: mdsetor, attributes:["setor"]}})


    if(funcionario.setor.dataValues.setor == process.env.SETOR_ADM){
        const ticket = await mod.findAll({attributes: ["idticket", "titulo", "descricao", "status", "createdAt"], include:{model: modfun, as:"relator", attributes: ["nome"], include:{model: mdsetor, attributes:["setor"]}}})
        res.status(200).json(ticket)
    }else if(funcionario.setor.dataValues.setor != process.env.SETOR_ADM){
        const ticket = await mod.findAll({attributes: ["idticket", "titulo", "descricao", "status", "createdAt"], where: {relator_id: iddofuncionario}, include:{model: modfun, as:"relator", attributes: ["nome"], include:{model: mdsetor, attributes:["setor"]}}})
        res.status(200).json(ticket)
    }  
    }catch(err){
        console.log(err)
       return res.status(500).json({mensagem: "Erro interno"})  
    }   
})


router.post("/", verify, validar(["titulo", "descricao"], "post"), control.abrir)

router.patch("/:id", verify, isadmin, validar(["status"], "patch"), control.alterar)


module.exports = router