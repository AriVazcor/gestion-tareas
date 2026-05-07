import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

export const ReminderSystem = () => {
    const { token } = useContext(AuthContext);
    const [activeReminder, setActiveReminder] = useState(null);

    useEffect(() => {
        // Si no hay sesión iniciada, no hacemos nada
        if (!token) return;

        const checkReminders = async () => {
            try {
                // Buscamos tareas pendientes de avisar 
                const response = await axios.get('/reminders/pending');
                
                // Si el servidor nos devuelve tareas y no estamos mostrando ya un aviso
                if (response.data.length > 0) {
                    // Mostramos la primera tarea que haya caducado 
                    setActiveReminder(response.data[0]);
                }
            } catch (error) {
                console.error('Error comprobando recordatorios silenciosos', error);
            }
        };

        // Hacemos una comprobación inicial nada más cargar
        checkReminders();

        // Configuramos el "reloj" para que compruebe cada 25 segundos (25000 milisegundos) 
        const intervalId = setInterval(checkReminders, 25000);

        // Limpieza: si el usuario cierra sesión o se va, apagamos el reloj
        return () => clearInterval(intervalId);
    }, [token]);

    const handleAcknowledge = async () => {
        if (!activeReminder) return;

        try {
            // Le decimos al backend que ya hemos visto este aviso 
            await axios.post(`/reminders/${activeReminder._id}/mark-sent`);
            // Cerramos la ventana modal
            setActiveReminder(null);
        } catch (error) {
            console.error('Error al marcar el recordatorio como leído', error);
            // Lo cerramos igual para no bloquear al usuario
            setActiveReminder(null);
        }
    };

    // Si no hay recordatorios activos, el componente es "invisible"
    if (!activeReminder) return null;

    // Si hay un recordatorio, renderizamos el Modal 
    return (
        <div style={styles.overlay}>
            <div style={styles.modal}>
                <div style={styles.icon}>⏰</div>
                <h3 style={styles.title}>¡Recordatorio!</h3>
                <p style={styles.message}>
                    Tienes una tarea pendiente: <br/>
                    <strong>{activeReminder.text}</strong>
                </p>
                <button onClick={handleAcknowledge} style={styles.btnAcknowledge}>
                    Entendido
                </button>
            </div>
        </div>
    );
};

const styles = {
    overlay: {
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        zIndex: 9999, // Por encima de TODO
    },
    modal: {
        backgroundColor: '#fff', padding: '32px', borderRadius: '16px',
        width: '90%', maxWidth: '350px', textAlign: 'center',
        boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
        animation: 'popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
    },
    icon: { fontSize: '48px', marginBottom: '16px' },
    title: { marginTop: 0, color: '#dc3545', fontSize: '24px' },
    message: { color: '#444', fontSize: '16px', lineHeight: '1.5', marginBottom: '24px', backgroundColor: '#f8f9fa', padding: '12px', borderRadius: '8px' },
    btnAcknowledge: { padding: '12px 24px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', width: '100%' }
};