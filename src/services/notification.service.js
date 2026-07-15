class NotificationService {
    enviarAlertaColision(vueloId, otroVueloId, distancia) {
        console.warn(
            `[ALERTA DE COLISIÓN] El vuelo ${vueloId} está a menos de 500m del vuelo ${otroVueloId}. Distancia: ${distancia.toFixed(2)}m`
        );
    }
}

export default NotificationService;