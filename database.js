 //Configuración para conectar a la base de datos MySQL
const mysql = require('mysql2');

const conexion = mysql.createConnection({
  host: 'localhost',
  port: 3307, // aquí lo importante
  user: 'root',
  password: '',
  database: 'cellexaminer1'
});

conexion.connect((err) => {
  if (err) throw err;
  console.log('Conectado a la base de datos MySQL en el puerto 3307');
});

module.exports = conexion;
