import odm from "../config/mongoose.js";

const notificacionSchema = new odm.Schema({
  numeroPedido: { type: String, required: true, unique: true }, // Campo obligatorio [cite: 10]
  cliente: { type: String, required: true },                    // Campo obligatorio [cite: 11]
  montoTotal: { type: Number, required: true },                  // Campo obligatorio [cite: 13]
  automovil: {
    marca: { type: String, required: true },
    modelo: { type: String, required: true },
    tipo: { type: String }
  },
  // REQUISITO: Inicialmente registrados como “no leídos” en formato String [cite: 14]
  estadoLogistica: { type: String, enum: ['no leído', 'leído'], default: 'no leído' },
  // REQUISITO MÓDULO 2: Control del flujo del pago QR [cite: 16]
  estadoPago: { type: String, enum: ['pendiente', 'pagado'], default: 'pendiente' },
  fecha_registro: { type: Date, default: Date.now } // Campo obligatorio [cite: 12]
}, { collection: "notificacion", versionKey: "version" });

export const Notificacion = odm.model('notificacion', notificacionSchema);

export const create = async function(objPedido) {
    return await Notificacion.create(objPedido);
};

export const actualizarLecturaLogistica = async function(numeroPedido) {
    return await Notificacion.findOneAndUpdate(
        { numeroPedido: numeroPedido },
        { estadoLogistica: 'leído' }, // Actualiza a leído cuando logística confirme [cite: 15]
        { new: true }
    );
};

export const updateEstadoPago = async function(numeroPedido) {
    return await Notificacion.findOneAndUpdate(
        { numeroPedido: numeroPedido },
        { estadoPago: 'pagado' }, // Actualiza el estado a pagado en MongoDB [cite: 19]
        { new: true }
    );
};