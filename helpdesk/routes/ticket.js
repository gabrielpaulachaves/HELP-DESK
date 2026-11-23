const express = require("express")
const router = express.Router()
const mod = require("../models/modticket")
const control = require("../controller/conTicket")
const {verify} = require("../middlewares/middleUser")
const validar = require("../middlewares/middleTicket")




router.post("/", verify, validar(["titulo", "descricao"], "post"), control.abrir)




module.exports = router