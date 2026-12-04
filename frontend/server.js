const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

// Base de datos simulada en memoria
const users = [];
const SECRET_KEY = 'clave_secreta_super_segura';

// ==========================================
// 1. [Usuarios] Registro (POST /register)
// ==========================================
app.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body;

  // Validar si el usuario ya existe
  const userExists = users.find(u => u.email === email);
  if (userExists) {
    return res.status(400).json({ message: 'El correo ya está registrado' });
  }

  // Encriptar contraseña
  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: users.length + 1,
    name,
    email,
    password: hashedPassword,
    role: role || 'CONSULTOR', // Rol por defecto
    is_active: true
  };

  users.push(newUser);

  res.status(201).json({
    message: 'Usuario registrado con éxito',
    user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role }
  });
});

// ==========================================
// 2. [Usuarios] Inicio de sesión (POST /login)
// ==========================================
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  // Buscar usuario activo
  const user = users.find(u => u.email === email && u.is_active);
  if (!user) {
    return res.status(404).json({ message: 'Usuario no encontrado o inactivo' });
  }

  // Verificar contraseña
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: 'Credenciales incorrectas' });
  }

  // Generar token JWT
  const token = jwt.sign(
    { id: user.id, role: user.role },
    SECRET_KEY,
    { expiresIn: '2h' }
  );

  res.json({
    message: 'Inicio de sesión exitoso',
    token,
    user: { id: user.id, name: user.name, role: user.role }
  });
});

// Iniciar servidor
app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
