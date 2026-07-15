import VueloDao from '../daos/vuelo.dao.js';
import VueloService from '../services/vuelo.service.js';
import VueloController from '../controllers/vuelo.controller.js';
import NotificationService from '../services/notification.service.js';

const vueloDao = new VueloDao();
const notificationService = new NotificationService();

const vueloService = new VueloService(vueloDao, notificationService);
const vueloController = new VueloController(vueloService);

export default vueloController;