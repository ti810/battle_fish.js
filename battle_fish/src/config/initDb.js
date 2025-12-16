const db = require("./database");


function initDb() {
    const createUsuario = `
    CREATE TABLE IF NOT EXISTS usuarios(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    senha TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );`;

    const createGrupo = `
    CREATE TABLE IF NOT EXISTS grupos(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );`;

    const createIntegrante = `
    CREATE TABLE IF NOT EXISTS integrantes(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    id_grupo INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );`;

    const createPeixe = `
    CREATE TABLE IF NOT EXISTS peixes(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome  TEXT NOT NULL,
    tamanho TEXT NOT NULL,
    peso FLOAT,
    id_integrante INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_integrante) REFERENCES integrantes(id) ON DELETE CASCADE
    );`;

    const createEvento = `
    CREATE TABLE IF NOT EXISTS eventos(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    descricao TEXT NOT NULL,
    data DATE,
    premiacao TEXT NOT NULL,
    status TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );`;

    const createRanking = `
    CREATE TABLE IF NOT EXISTS ranking(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pontos_grupo FLOAT,
    pontos_final FLOAT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );`;

    const exec = db.transaction(() => {
        db.exec(createUsuario);
        db.exec(createGrupo);
        db.exec(createIntegrante);
        db.exec(createPeixe);
        db.exec(createEvento);
        db.exec(createRanking);
    });

    exec();
    console.log("DB Inicializado (Tabelas prontas)");


};

module.exports = initDb;