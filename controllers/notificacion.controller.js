import * as snotificacion from "../services/notificacion.service.js";

export const create = async function(req, res) {
    console.log("------------controller: Crear Pedido------------");
    try {
        const notificaciones = await snotificacion.create(req.body);
        res.status(201).json(notificaciones || {});
    } catch (error) {
        console.log(error);
        res.status(500).json({ "error": "Error ingresando registros" });
    }
};

export const pagoQR = async function(req, res) {
    console.log("------------controller: Procesar Pago QR------------");
    try {
        const { numeroPedido } = req.body;
        const results = await snotificacion.procesarPagoQR(numeroPedido);
        res.json(results || {});
    } catch (error) {
        console.log(error);
        res.status(500).json({ "error": "Error al procesar el pago" });
    }
};