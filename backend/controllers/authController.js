const User = require('../models/User');
const bcrypt = require('bcrypt');
// Necesitaremos jsonwebtoken (jwt) para el login
const jwt = require('jsonwebtoken');

// Controlador para el Registro
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // 1. Comprobamos si el usuario ya existe
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'El usuario ya existe' });
        }

        // 2. Encriptamos la contraseña con bcrypt
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Creamos el nuevo usuario
        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        // 4. Devolvemos respuesta (sin contraseña)
        res.status(201).json({ message: 'Usuario creado con éxito', userId: newUser._id }); 
    } catch (error) {
        res.status(500).json({ message: 'Error en el servidor', error: error.message });
    }
};

// Controlador para el Login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body; 

        // 1. Buscamos al usuario
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Credenciales inválidas' });
        }

        // 2. Comparamos las contraseñas
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Credenciales inválidas' });
        }

        // 3. Generamos un token JWT (la "llave" para que el usuario esté logueado)
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        // 4. Devolvemos el token
        res.status(200).json({ token }); 
    } catch (error) {
        res.status(500).json({ message: 'Error en el servidor', error: error.message });
    }
};

// Controlador para "Me" (Obtener datos del usuario actual)
exports.getMe = async (req, res) => {
    try {
        // req.user lo añadiremos más tarde con un middleware protector
        const user = await User.findById(req.user.userId).select('-password'); // Excluimos la contraseña por seguridad
        if (!user) {
             return res.status(404).json({ message: 'Usuario no encontrado' });
        }
        res.status(200).json(user); 
    } catch (error) {
         res.status(500).json({ message: 'Error en el servidor', error: error.message });
    }
};