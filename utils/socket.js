import { Server } from "socket.io";
import { FRONTEND_URL } from "./constantes.js";
import * as snotificacion from "../services/notificacion.service.js";

let io;

export const configSocket = function(server) {
  console.log("io.configSocket - Ecosistema eCommerce de Autos");
  io = new Server(server, {
    cors: { origin: FRONTEND_URL }
  });

  io.on("connection", (socket) => {
    console.log("Usuario conectado al socket: ", socket.id);

    // Lógica nativa de matriculación del profesor
    socket.on("matriculado", (usuario) => {
      socket.join(usuario); // Establece el túnel de comunicación
      console.log(`Usuario ${usuario} matriculado con éxito`);
    });

    // MÓDULO 1: Cuando Logística recibe la notificación, envía una confirmación por socket [cite: 15]
    socket.on("pedido_leido_logistica", async (data) => {
      console.log("Confirmación recibida de Logística para pedido:", data.numeroPedido);
      await snotificacion.marcarComoLeidoLogistica(data.numeroPedido);
    });

    socket.on("disconnect", () => {
      console.log("Usuario desconectado del socket: ", socket.id);
    });
  });

  return io;
};

export const getIO = function() {
  if (!io) {
    throw new Error("Socket.io no inicializado");
  }
  return io;
};