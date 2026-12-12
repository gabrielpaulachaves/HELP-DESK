const express = require("express")
const router = express.Router()
const mod = require("../models/modfunc")
const mdsetor = require("../models/modsetor")
const {validar, verify, isigual} = require("../middlewares/middleUser")
const control = require("../controller/conUser")




router.get("/", verify,async(req, res)=>{
    try{
        req.body
      const func = await mod.findAll({attributes: ["idfuncionario", "nome", "usuario", "funcao"], order:[["idfuncionario", "DESC"]], include:{model: mdsetor, attributes:["setor"]}})
      res.status(200).json(func)
    }catch{
       res.status(500).json({mensagem: "erro interno"}) 
    }
})
                    
router.post("/", validar(["nome","usuario", "senha", "funcao", "setor_id"] ,"post"), control.cadastrar)

router.post("/login", validar(["usuario", "senha"], "login"),control.login)

router.patch("/:id", verify, isigual,validar(["nome", "senha"], "patch"), control.alterar)



module.exports = router