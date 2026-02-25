import express from 'express';
import mongoose from 'mongoose';
import mocksRouter from './routes/mocks.router.js';

const app = express();

// Middlewares
app.use(express.json());

// Conexión a MongoDB (Asegúrate de poner tu URL)
mongoose.connect('mongodb://127.0.0.1:27017/nombre_de_tu_db')
    .then(() => console.log("Conectado a DB"))
    .catch(err => console.error("Error de conexión", err));

// Rutas
app.use('/api/mocks', mocksRouter);

app.listen(8080, () => console.log("Servidor corriendo en el puerto 8080"));