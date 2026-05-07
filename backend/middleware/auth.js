const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // 1. Obtenemos el token de la cabecera (header) de la petición
    const authHeader = req.header('Authorization');

    // 2. Si no hay token, no pasa
    if (!authHeader) {
        return res.status(401).json({ message: 'No hay token, autorización denegada' });
    }

    try {
        // El frontend enviará el token con el formato "Bearer eyJhbGciOi...", así que extraemos solo el token
        const token = authHeader.split(' ')[1];

        // 3. Verificamos que el token sea auténtico usando nuestro JWT_SECRET
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 4. Si es válido, guardamos los datos del usuario (el userId) dentro de la petición (req)
        // De esta forma, los controladores sabrán exactamente qué usuario está haciendo la petición
        req.user = decoded; 
        
        // 5. ¡Le dejamos pasar al controlador!
        next(); 
    } catch (error) {
        res.status(401).json({ message: 'El token no es válido o ha expirado' });
    }
};