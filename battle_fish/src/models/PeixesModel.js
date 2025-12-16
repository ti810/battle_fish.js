const db = require("../config/database")

const PeixesModel = {
    create: (nome, tamanho, peso, id_integrante) => {
        const stmt = db.prepare("INSERT INTO usuarios (nome, tamanho, peso, id_integrante)  VALUES (?, ?, ?,?)");
        return stmt = db.run(nome, tamanho, peso, id_integrante);

    },

    findall: () => {
        return db.prepare("SELECT * FROM peixes ORDER BY create_at DESC").all();
    },

    findById: () =>{
        return db.prepare("SELECT * FROM peixes WHERE id = ?").get(id);
    },

    findByName: () =>{
        return db.prepare("SELECT * FROM peixes WHERE nome = ?").get(nome);
    },

    update: (id, fields) => {
        const stmt = db.prepare("UPDATE peixes SET nome = ?, tamanho = ?, peso = ?  WHERE id = ?");
        return stmt = db.run(fields.nome, fields.tamanho, fields.peso);
    },

    delete: () => {
        return db.prepare("DELETE FROM peixes WHERE id = ?").run(id);
    },

};

module.exports = PeixesModel;
