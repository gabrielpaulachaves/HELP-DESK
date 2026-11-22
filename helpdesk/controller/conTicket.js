const mod = require("../models/modticket")

const abrir = async(req, res)=>{
    try{
       const newtic = req.newtic
    const relatorid = req.iddousuario
    
    const novotick = await mod.create({
           relator_id: relatorid,
            titulo: newtic.titulo,
            descricao: newtic.descricao
    })
    return res.status(201).json({idticket: novotick.idticket,titulo: novotick.titulo, descricao: novotick.descricao})
    }catch(err){
         res.status(500).json({mensagem: "erro interno por parte da configuração"}) 
       console.log(err)
    }
}

module.exports = {abrir}