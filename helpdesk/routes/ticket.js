const express = require("express")
const router = express.Router()
const mod = require("../models/modticket")
const mdsetor = require("../models/modsetor")
const modfun = require("../models/modfunc")
const control = require("../controller/conTicket")
const {verify} = require("../middlewares/middleUser")
const validar = require("../middlewares/middleTicket")
const {isadmin} = require("../helpers/Auth")

router.get("/", verify, async(req, res)=>{
    try{
    const iddofuncionario = req.iddousuario   
    const funcionario = await modfun.findOne({where:{idfuncionario: iddofuncionario}, attributes: ["nome", "usuario", "funcao"], include:{model: mdsetor, attributes:["setor"]}})
    const setor = await mdsetor.findOne({where:{setor:"TI"}, attributes:["setor"]})
    console.log("logo abaixo")
    console.log(funcionario.setor.dataValues.setor)
    console.log(setor.dataValues.setor)

    if(funcionario.setor.dataValues.setor == setor.dataValues.setor){
        const ticket = await mod.findAll({attributes: ["idticket", "titulo", "descricao", "status", "createdAt"], include:{model: modfun, as:"relator", attributes: ["nome"], include:{model: mdsetor, attributes:["setor"]}}})
        res.status(200).json(ticket)
    }else if(funcionario.setor != "TI"){
        const ticket = await mod.findAll({attributes: ["idticket", "titulo", "descricao", "status", "createdAt"], where: {relator_id: iddofuncionario}, include:{model: modfun, as:"relator", attributes: ["nome"], include:{model: mdsetor, attributes:["setor"]}}})
        res.status(200).json(ticket)
    }else{
        res.status(404).json({mensagem: "Erro ao buscar"})
    }  
    }catch(err){
        res.status(500).json({mensagem: "Erro interno"})
        console.log(err)
    }   
})


router.post("/", verify, validar(["titulo", "descricao"], "post"), control.abrir)

router.patch("/:id", verify, isadmin, validar(["status"], "patch"), control.alterar)


module.exports = router