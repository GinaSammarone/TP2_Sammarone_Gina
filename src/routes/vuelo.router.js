import { Router } from 'express';
import vueloController from '../container/container.js';

const vueloRouter = Router();

vueloRouter.post('/', vueloController.ingresarVuelo);
vueloRouter.get('/', vueloController.listarVuelos);

export default vueloRouter;