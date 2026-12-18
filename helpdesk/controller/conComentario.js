const mod = require("../models/modcom")
const mdticket = require("../models/modticket")
const mdfun = require("../models/modfunc")
const mdsetor = require("../models/modsetor")


const comentar = async(req, res)=>{
    try{
       const tick = req.params.id
       const newcom = req.newcom
       const ticket = await mdticket.findOne({where:{ idticket: tick}, attributes: ["relator_id", "status"]})
       const escritorid = req.iddousuario
       const funcionario = await mdfun.findOne({where: {idfuncionario: escritorid}, attributes: ["nome", "usuario", "setor_id"], include:{model: mdsetor, attributes:["setor"]}})

       if(!funcionario){
            return res.status(401).json({mensagem:"usuario não existe"})
       }
       if(!ticket){
            return res.status(404).json({mensagem: "Ticket não existe"})
        }else{
            if(ticket.relator_id !== escritorid && funcionario.setor.idsetor !== process.env.SETOR_ADM){
                return res.status(401).json({mensagem: "Você não tem permissão para publicar um comentário nesse ticket"})
        }
        }
        
    const novocom = await mod.create({
           ticket_id: tick,
            escritor_id: escritorid,
            comentario: newcom.comentario
    })
    }catch(err){
         res.status(500).json({mensagem: "erro interno por parte da configuração"}) 
       console.log(err)
    }
}

module.exports = {comentar}

