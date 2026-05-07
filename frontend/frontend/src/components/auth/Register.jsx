import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

export const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            await axios.post('/auth/register', formData);
            toast.success('¡Cuenta creada con éxito! Ya puedes iniciar sesión.');
            navigate('/login'); // Redirige al login
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error al registrar el usuario');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Crear Cuenta</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <input 
                        type="text" 
                        name="name" 
                        placeholder="Tu nombre" 
                        value={formData.name} 
                        onChange={handleChange} 
                        required 
                        style={styles.input}
                    />
                    <input 
                        type="email" 
                        name="email" 
                        placeholder="Tu correo electrónico" 
                        value={formData.email} 
                        onChange={handleChange} 
                        required 
                        style={styles.input}
                    />
                    <input 
                        type="password" 
                        name="password" 
                        placeholder="Contraseña" 
                        value={formData.password} 
                        onChange={handleChange} 
                        required 
                        style={styles.input}
                    />
                    <button type="submit" disabled={loading} style={styles.button}>
                        {loading ? 'Cargando...' : 'Registrarse'}
                    </button>
                </form>
                <p style={styles.linkText}>
                    ¿Ya tienes cuenta? <Link to="/login" style={styles.link}>Inicia sesión aquí</Link>
                </p>
            </div>
        </div>
    );
};

// Unos estilos rápidos y modernos integrados en el componente
const styles = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f4f4f9' },
    card: { backgroundColor: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' },
    title: { textAlign: 'center', marginBottom: '24px', color: '#333' },
    form: { display: 'flex', flexDirection: 'column', gap: '16px' },
    input: { padding: '12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '16px' },
    button: { padding: '12px', borderRadius: '6px', border: 'none', backgroundColor: '#007BFF', color: 'white', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' },
    linkText: { textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#666' },
    link: { color: '#007BFF', textDecoration: 'none', fontWeight: 'bold' }
};