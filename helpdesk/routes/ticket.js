const express = require("express")
const router = express.Router()
const mod = require("../models/modticket")
const mdsetor = require("../models/modsetor")
const modfun = require("../models/modfunc")
const control = require("../controller/conTicket")
const {verify} = require("../middlewares/middleUser")
const validar = require("../middlewares/middleTicket")


router.get("/", verify,async(req, res)=>{
    try{
       const iddofuncionario = req.iddousuario   
    const funcionario = await modfun.findAll({where: idfuncionario = iddofuncionario},{include: mdsetor})
    

    if(funcionario.setor == "TI"){
        const ticket = await mod.findAll()
        res.status(200).json(ticket)
    }else if(funcionario.setor != "TI"){
        const ticket = await mod.findAll({where: relator_id = iddofuncionario})
        res.status(200).json(ticket)
    }else{
        res.status(404).json({mensagem: "Erro ao buscar"})
    }  
    }catch(err){
        res.status(500).json({mensagem: "Erro interno"})
    }   
})


router.post("/", verify, validar(["titulo", "descricao"], "post"), control.abrir)




module.exports = router