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
      
      if(!ticket){
         return res.status(404).json({mensagem: "ticket não existe"})
      }else if(ticket.status === attick.status){
         return res.status(400).send({mensagem:`Erro ao alterar status, o status desse ticket já está como ${attick.status}`}) 
      }else{
         await mod.update(attick,{where: {idticket: id}})
         return res.status(204).send() 
      }   
   }catch(err){
               res.status(500).json({mensagem: "erro interno por parte da configuração"}) 
       console.log(err)
   }
}

module.exports = {abrir, alterar}

//primeiro teste: mandar atualizar um ticket com mesmo status duas vezes = [1]
//segundo teste: mandar atualizar um ticket com id que nao existe = [0]