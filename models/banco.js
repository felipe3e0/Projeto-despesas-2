const mongoose = require('mongoose');
const bancoSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    cnpj: { type: String, required: true }, 
    logo: { type: String },
    
    createdAt: { type: Date, default: Date.now }    
});


const Banco = mongoose.model('Banco', bancoSchema);


module.exports = Banco
