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
        
        const where = {}
    if(!funcionario) return res.status(404).json({mensagem:"Usuário não existe"})

    if(funcionario.setor.dataValues.setor != process.env.SETOR_ADM){
        where.relator_id = iddofuncionario 

    }
    const buscafiltrada = {attributes: ["idticket", "titulo", "descricao", "status", "createdAt"], where: where, include:{model: modfun, as:"relator", attributes: ["nome"], include:{model: mdsetor, attributes:["setor"]}}}

    const exibir = await mod.findAll(buscafiltrada)

            res.status(200).json(exibir)

    }catch(err){
        console.log(err)
       return res.status(500).json({mensagem: "Erro interno"})  
    }   
})


router.post("/", verify, validar(["titulo", "descricao"], "post"), control.abrir)

router.patch("/:id", verify, isadmin, validar(["status"], "patch"), control.alterar)


module.exports = router