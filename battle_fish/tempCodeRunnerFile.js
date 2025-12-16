const express = require("express");
const initDb = require('./src/config/initDb');
const userRoutes = require("./src/routes/userRoutes");



const app = express();
app.use(express.json());

initDb();

app.use('/users', userRoutes);

app.get('/', (req,res) => {
    res.send("API funcionando");
});

app.listen(3000, () => {
    console.log("Servidor rodando http://localhost:3000");
});

