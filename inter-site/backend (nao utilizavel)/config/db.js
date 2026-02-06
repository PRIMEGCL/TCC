const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/interdb');
    console.log('Banco de dados conectado com sucesso');
  } catch (error) {
    console.error('Erro ao conectar no MongoDB:', error);
  }
};

module.exports = connectDB;
