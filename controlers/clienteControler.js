const Book = require("../models/cliente");

const createCliente = async (req, res) => {
 try {
   const {nome,sobrenome,cpf,genre,senha} = req.body;
   const newCliente = new Cliente({nome,sobrenome,cpf,genre,senha});
   await newCliente.save();
   res.status(201).json(newCliente);
 } catch (err) {
   res.status(500).json({ error: "Erro ao criar um Cliente" });
 }
};