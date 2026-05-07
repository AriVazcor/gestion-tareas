/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

// Configuramos la URL base de nuestro backend para todo el frontend
axios.defaults.baseURL = 'http://localhost:5000';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // 1. Movemos las funciones ARRIBA para que el useEffect ya sepa que existen
    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    };

    const login = (newToken) => {
        localStorage.setItem('token', newToken);
        setToken(newToken);
    };

    useEffect(() => {
        // 2. Envolvemos todo en una función asíncrona para que React no se queje de actualizaciones síncronas
        const verifySession = async () => {
            if (token) {
                axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                try {
                    const response = await axios.get('/auth/me');
                    setUser(response.data);
                } catch {
                    toast.error('Sesión caducada. Por favor, vuelve a iniciar sesión.');
                    logout();
                } finally {
                    setLoading(false);
                }
            } else {
                delete axios.defaults.headers.common['Authorization'];
                setUser(null);
                setLoading(false);
            }
        };

        verifySession();
    }, [token]);

    return (
        <AuthContext.Provider value={{ token, user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};