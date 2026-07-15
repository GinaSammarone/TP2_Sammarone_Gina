import express from 'express';
import vueloRouter from './src/routes/vuelo.router.js';
import {SERVER_PORT} from './src/config/config.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/vuelos', vueloRouter);

app.use((req, res) => {
    res.status(404).json({ errorMsg: "Recurso no encontrado" });
});

app.listen(SERVER_PORT, () => {
    console.log(`Servidor de la torre de control en http://localhost:${SERVER_PORT}`);
});