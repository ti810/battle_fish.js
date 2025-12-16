const db = require("../config/database")

const IntegrantesModel = {
    create: (nome, id_grupo) => {
        const stmt = db.prepare("INSERT INTO integrantes (nome, id_grupo) VALUES (?, ?)");
        return stmt = db.run(nome, id_grupo);

    },

    findall: () => {
        return db.prepare("SELECT * FROM usuarios ORDER BY create_at DESC").all();
    },

    findById: () =>{
        return db.prepare("SELECT * FROM integrantes WHERE id = ?").get(id);
    },

    findByName: () =>{
        return db.prepare("SELECT * FROM integrantes WHERE nome = ?").get(nome);
    },

    update: (id, fields) => {
        const stmt = db.prepare("UPDATE integrantes SET nome = ?  WHERE id = ?");
        return stmt = db.run(fields.nome);
    },

    delete: () => {
        return db.prepare("DELETE FROM integrantes WHERE id = ?").run(id);
    },

};

module.exports = IntegrantesModel;
