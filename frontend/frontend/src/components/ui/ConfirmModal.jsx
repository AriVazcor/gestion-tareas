export const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel }) => {
    // Si no está abierto, no renderizamos nada
    if (!isOpen) return null;

    return (
        <div style={styles.overlay}>
            <div style={styles.modal}>
                <h3 style={styles.title}>{title}</h3>
                <p style={styles.message}>{message}</p>
                <div style={styles.buttonContainer}>
                    {/* Botón de cancelar a la izquierda */}
                    <button onClick={onCancel} style={styles.btnCancel}>Cancelar</button>
                    {/* Botón destructivo a la derecha */}
                    <button onClick={onConfirm} style={styles.btnDanger}>Borrar</button>
                </div>
            </div>
        </div>
    );
};

const styles = {
    overlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.6)', // Fondo oscuro semitransparente
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999 // Asegura que esté por encima de toda la aplicación
    },
    modal: {
        backgroundColor: '#fff',
        padding: '30px',
        borderRadius: '12px',
        width: '90%',
        maxWidth: '400px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        textAlign: 'center',
        animation: 'fadeIn 0.2s ease-out' // Pequeño efecto visual si el navegador lo soporta
    },
    title: { marginTop: 0, color: '#333', fontSize: '20px' },
    message: { color: '#666', marginBottom: '24px', fontSize: '15px', lineHeight: '1.5' },
    buttonContainer: { display: 'flex', justifyContent: 'center', gap: '12px' },
    btnCancel: { padding: '10px 20px', backgroundColor: '#e0e0e0', color: '#333', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' },
    btnDanger: { padding: '10px 20px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }
};