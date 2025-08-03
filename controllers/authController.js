// controllers/authController.js

// Simulación de base de datos
const usuarios = [];

exports.registrar = (req, res) => {
  const { usuario, contraseña } = req.body;

  if (!usuario || !contraseña) {
    return res.status(400).json({ mensaje: 'Faltan datos' });
  }

  // Verificar si el usuario ya existe
  const existe = usuarios.find(u => u.usuario === usuario);
  if (existe) {
    return res.status(400).json({ mensaje: 'El usuario ya existe' });
  }

  usuarios.push({ usuario, contraseña });
  res.status(201).json({ mensaje: 'Usuario registrado correctamente' });
};

exports.login = (req, res) => {
  const { usuario, contraseña } = req.body;

  const encontrado = usuarios.find(u => u.usuario === usuario && u.contraseña === contraseña);
  if (!encontrado) {
    return res.status(401).json({ mensaje: 'Credenciales inválidas' });
  }

  res.json({ mensaje: 'Inicio de sesión exitoso' });
};
