import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

export const ProtectedRoute = ({ children }) => {
    const { token, loading } = useContext(AuthContext);

    // Mientras comprobamos si el token es válido, mostramos un mensaje
    if (loading) return <div style={{ padding: '20px' }}>Cargando aplicación...</div>;

    // Si no hay token, lo mandamos al login de un plumazo
    if (!token) return <Navigate to="/login" />;

    // Si todo está bien, le enseñamos el componente que intentaba ver
    return children;
};