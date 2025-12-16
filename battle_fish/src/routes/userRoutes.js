const express = require("express");
const {createUser} = require("../models/UserModel")
const {findAll} = require("../models/UserModel")

const router = express.Router();

router.post("/", (req, res) => {
    const {nome, email, senha} = req.body;

    try{
        const result = createUser(nome, email, senha);

        return res.status(201).json({
            id: result.lastInsertRowid,
            nome,
            email
        })
    } catch(err) {
    return res.status(500).json({
      error: "erro ao inserir no banco"
    });
  }
})

router.get("/", (req, res) => {
    const users= findAll()
    res.status(200).json(users)
});

module.exports = router;