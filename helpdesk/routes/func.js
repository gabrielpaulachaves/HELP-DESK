const express = require("express")
const router = express.Router()
const mod = require("../models/modfunc")
const {validar, verify, isigual} = require("../middlewares/middleUser")
const control = require("../controller/conUser")




router.get("/", async(req, res)=>{
    try{
        req.body
      const func = await mod.findAll({raw: true, order:[["idfuncionario", "DESC"]]})
      res.status(200).json(func)
    }catch{
       res.status(500).json({mensagem: "erro interno"}) 
    }
})
                    
router.post("/", validar(["nome","usuario", "senha", "funcao", "setor_id"] ,"post"), control.cadastrar)

router.post("/login", validar(["usuario", "senha"], "login"),control.login)

router.patch("/:id", verify, isigual,validar(["nome", "senha"], "patch"), control.alterar)



module.exports = router