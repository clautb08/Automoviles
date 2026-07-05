import _mongoose from 'mongoose';

// Conectamos directamente a la nueva base de datos del proyecto de autos
_mongoose.connect('mongodb://localhost:27017/bdprueba2')
.then(() => console.log('Conectado a MongoDB - bdprueba2'))
.catch(err => console.error('Error de conexión:', err));

_mongoose.connection.on('connected', () => {
  console.log('Mongoose conectado exitosamente');
});

_mongoose.connection.on('error', (err) => {
  console.error('Error en Mongoose:', err);
});

export default _mongoose;