const db = require("../config/database");

const GruposModel = {
    create: (nome) => {
        const stmt = db.prepare("INSERT INTO grupos (nome) VALUES (?)");
        return stmt.run(nome);

    },

    findAll: () => {
        return db.prepare("SELECT * FROM grupos ORDER BY created_at DESC").all();
    },

    findById: () =>{
        return db.prepare("SELECT * FROM grupos WHERE id = ?").get(id);
    },

    findByName: () =>{
        return db.prepare("SELECT * FROM grupos WHERE nome = ?").get(nome);
    },

    update: (id, fields) => {
        const stmt = db.prepare("UPDATE grupos SET nome = ? WHERE id = ?");
        return stmt.run(fields.nome, id);
    },

    delete: (id) => {
        return db.prepare("DELETE FROM grupos WHERE id = ?").run(id);
    },

};

module.exports = GruposModel;
