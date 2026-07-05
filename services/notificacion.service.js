import * as schemaNotificacion from "../schemas/notificacion.schema.js";
import { getIO } from "../utils/socket.js";

export const create = async function(objPedido) {
    let results = await schemaNotificacion.create(objPedido);
    const io = getIO();

    // MÓDULO 1: Envía notificación en tiempo real a la identidad "logistica" con los 4 campos exactos [cite: 8, 9]
    io.to("logistica").emit("notificacion_logistica", {
        numeroPedido: results.numeroPedido, // [cite: 10]
        cliente: results.cliente,           // [cite: 11]
        montoTotal: results.montoTotal,     // [cite: 13]
        fecha_registro: results.fecha_registro // [cite: 12]
    });

    return results;
};

export const marcarComoLeidoLogistica = async function(numeroPedido) {
    return await schemaNotificacion.actualizarLecturaLogistica(numeroPedido);
};

export const procesarPagoQR = async function(numeroPedido) {
    let results = await schemaNotificacion.updateEstadoPago(numeroPedido);

    if (results) {
        const io = getIO();
        // MÓDULO 2: Al realizar el pago, se activa un socket que envía un mensaje de confirmación al cliente indicando éxito [cite: 19]
        io.to("cliente_pago").emit("nuevaNotificacion", {
            mensaje: "Pago realizado exitosamente", // Mensaje exigido [cite: 19]
            numeroPedido: results.numeroPedido,
            fecha_registro: new Date()
        });
    }
    return results;
};