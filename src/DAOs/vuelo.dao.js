class VueloDao {
    constructor() {
        this.vuelos = [];
    }

    guardarOActualizar(vuelo) {
        const index = this.vuelos.findIndex(v => v.id === vuelo.id);
        if (index !== -1) {
            this.vuelos[index] = { ...vuelo }; 
        } else {
            this.vuelos.push({ ...vuelo }); 
        }
        return vuelo;
    }

    obtenerTodos() {
        return this.vuelos;
    }
}

export default VueloDao;