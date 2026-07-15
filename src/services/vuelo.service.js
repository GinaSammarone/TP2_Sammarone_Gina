class VueloService {
    constructor(vueloDao, notificationService) {
        this.vueloDao = vueloDao;
        this.notificationService = notificationService;
    }

    calcularDistancia(v1, v2) {
        // d = √((xa1 - xa2)² + (ya1 - ya2)² + (za1 - za2)²)
        const distanciaX = v1.xa - v2.xa;
        const distanciaY = v1.ya - v2.ya;
        const distanciaZ = v1.za - v2.za;

   
    const sumaDeCuadrados = (distanciaX * distanciaX) + (distanciaY * distanciaY) + (distanciaZ * distanciaZ);
    return Math.sqrt(sumaDeCuadrados);
    }

    procesarVuelo(datosVuelo) {
        this.vueloDao.guardarOActualizar(datosVuelo);

        const todos = this.vueloDao.obtenerTodos();
        const comprometidos = [];

        // Para calcular colisiones debe haber más de un vuelo ingresado
        if (todos.length > 1) {
            todos.forEach(v => {
                if (v.id !== datosVuelo.id) {
                    const distancia = this.calcularDistancia(datosVuelo, v);
                    if (distancia < 500) {
                        comprometidos.push(v.id);
                        console.warn(`[ALERTA] Vuelo ${datosVuelo.id} a menos de 500 metros del vuelo ${v.id}. Distancia: ${distancia.toFixed(2)}m`);
                    }
                }
            });
        }

        return comprometidos;
    }

    obtenerTodos() {
        return this.vueloDao.obtenerTodos();
    }
}

export default VueloService;