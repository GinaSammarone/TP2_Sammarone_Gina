import Vuelo from '../models/vuelo.model.js';
class VueloController {
    constructor(vueloService) {
        this.vueloService = vueloService;
    }

    // Validación estricta: 3 letras y 3 números en el ID
    validarDatos(data) {
        const { id, xa, ya, za } = data;
        const idValida = /^[A-Za-z]{3}[0-9]{3}$/; 
        
        if (!id || !idValida.test(id)) return false;
        if (typeof xa !== 'number' || typeof ya !== 'number' || typeof za !== 'number') return false;
        
        return true;
    }

    ingresarVuelo = (req, res) => {
        try {
            if (!this.validarDatos(req.body)) {
                return res.status(400).json({ errorMsg: "datos no válidos" });
            }
            const nuevoVuelo = new Vuelo(req.body);
            const comprometidos = this.vueloService.procesarVuelo(nuevoVuelo);
            return res.status(200).json(comprometidos);
        } catch (error) {
            return res.status(500).json({ errorMsg: "Error interno del servidor" });
        }
    }

    listarVuelos = (req, res) => {
        try {
            const vuelos = this.vueloService.obtenerTodos();
            return res.status(200).json(vuelos);
        } catch (error) {
            return res.status(500).json({ errorMsg: "Error interno del servidor" });
        }
    }
}

export default VueloController;