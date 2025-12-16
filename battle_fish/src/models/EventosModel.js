const db = require("../config/database")

const EventosModel = {
    create: (nome, descricao, data, premiacao, status) => {
        const stmt = db.prepare("INSERT INTO eventos (nome, descricao, data, premiacao, status) VALUES (?, ?, ?, ?, ?)");
        return stmt = db.run(nome, descricao, data, premiacao, status);

    },

    findall: () => {
        return db.prepare("SELECT * FROM eventos ORDER BY create_at DESC").all();
    },

    findById: () =>{
        return db.prepare("SELECT * FROM eventos WHERE id = ?").get(id);
    },

    findByName: () =>{
        return db.prepare("SELECT * FROM eventos WHERE nome = ?").get(nome);
    },

    update: (id, fields) => {
        const stmt = db.prepare("UPDATE usuarios SET nome = ?, descricao = ?, data = ?, premiacao = ?, status = ? WHERE id = ?");
        return stmt = db.run(fields.nome, fields.descricao, fields.data, fields.premiacao, fields.status);
    },

    delete: () => {
        return db.prepare("DELETE FROM eventos WHERE id = ?").run(id);
    },

};

module.exports = EventosModel;
