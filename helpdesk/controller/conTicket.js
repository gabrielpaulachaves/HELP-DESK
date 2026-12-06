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

const alterar = async(req, res)=>{
   try{
       const attick = req.attick
       const id = req.params.id
      
      const ticket = await mod.findOne({where: {idticket: id}})
      const ticketalterado = await mod.update(attick,{where: {idticket: id}})
      console.log(ticketalterado)
      if(!ticket){
         return res.status(404).json({mensagem: "ticket não existe"})
      }else if(ticket.status === req.body.status){
         return res.status(400).send({mensagem:`Erro ao alterar status, o desse ticket já está como ${req.body.status}`}) 
      }else{
         return res.status(204).send(ticketalterado) 
      }   
   }catch(err){
               res.status(500).json({mensagem: "erro interno por parte da configuração"}) 
       console.log(err)
   }
}

module.exports = {abrir, alterar}

//primeiro teste: mandar atualizar um ticket com mesmo status duas vezes = [1]
//segundo teste: mandar atualizar um ticket com id que nao existe = [0]