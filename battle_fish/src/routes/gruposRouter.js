const express = require("express")
const GruposModel = require("../models/gruposModel")

const router = express.Router()

router.post("/", (req, res) =>{
    const {nome} = req.body;

    try{
        const result = GruposModel.create(nome)
        return res.status(201).json({
            id: result.lastIsertRowid,
            nome
        })
    } catch(err){
        return res.status(500).json({
            error: "Não foi possivel criar o grupo"
        })
    }
})

router.get("/", (req,res) => {
    try{
        const listaGrupo = GruposModel.findAll()
        return res.status(200).json(listaGrupo)
    } catch(err){
        return res.status(500).json({
            error: "Não foi possivel listar os grupos"
        })
    }
})

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id)
    const result = GruposModel.delete(id)
    res.status(200).json({
        message: "excluido com sucesso"
    })
})
module.exports = router;