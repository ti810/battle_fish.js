const db = require("../config/database");

const UserModel = {
    createUser: (nome, email, senha) => {
        const stmt = db.prepare("INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)");
        return stmt.run(nome, email, senha);

    },

    findAll: () => {
        return db.prepare("SELECT id, nome, email FROM usuarios ORDER BY created_at DESC").all();
    },

    findById: (id) =>{
        return db.prepare("SELECT * FROM usuarios WHERE id = ?").get(id);
    },

    findByName: (nome) =>{
        return db.prepare("SELECT * FROM usuarios WHERE nome = ?").get(nome);
    },

    update: (id, fields) => {
        const stmt = db.prepare("UPDATE usuarios SET nome = ?, email = ?, senha = ? WHERE id = ?");
        return stmt.run(id, fields.nome, fields.email, fields.senha);
    },

    delete: (id) => {
        return db.prepare("DELETE FROM usuarios WHERE id = ?").run(id);
    },

};

module.exports = UserModel;

