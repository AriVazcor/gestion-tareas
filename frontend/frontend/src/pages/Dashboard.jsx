import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { ListManager } from '../components/lists/ListManager';
import { TaskManager } from '../components/tasks/TaskManager';
import { ReminderSystem } from '../components/tasks/ReminderSystem';

export const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [selectedListId, setSelectedListId] = useState(null);

    const handleLogout = () => {
        logout();
        toast.success('Sesión cerrada correctamente');
    };

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <h2 style={styles.logo}>✨ Mis Tareas</h2>
                <div style={styles.userInfo}>
                    <span style={styles.greeting}>Hola, <strong>{user?.name}</strong></span>
                    <button onClick={handleLogout} style={styles.logoutBtn}>Cerrar Sesión</button>
                </div>
            </header>

            <ReminderSystem />

            <main style={styles.main}>
                <aside style={styles.sidebar}>
                    <h3 style={styles.sectionTitle}>Tus Listas</h3>
                    <ListManager 
                        selectedListId={selectedListId} 
                        onSelectList={setSelectedListId} 
                    />
                </aside>

                <section style={styles.content}>
                    <TaskManager listId={selectedListId} />
                </section>
            </main>
        </div>
    );
};

const styles = {
    container: { display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#F9F7F3', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 40px', backgroundColor: '#FFFFFF', borderBottom: '1px solid #EAE6DF', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' },
    logo: { margin: 0, color: '#5C544E', fontSize: '22px', fontWeight: '600' },
    userInfo: { display: 'flex', alignItems: 'center', gap: '24px' },
    greeting: { fontSize: '15px', color: '#7D746D' },
    logoutBtn: { padding: '8px 18px', backgroundColor: '#FFD3B6', color: '#8A5A44', border: 'none', borderRadius: '20px', cursor: 'pointer', fontWeight: '600', transition: 'all 0.2s', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' },
    main: { display: 'flex', flex: 1, overflow: 'hidden', padding: '24px', gap: '24px', maxWidth: '1400px', margin: '0 auto', width: '100%', boxSizing: 'border-box' },
    sidebar: { width: '320px', backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '24px', overflowY: 'auto', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', border: '1px solid #EAE6DF' },
    sectionTitle: { marginTop: 0, marginBottom: '24px', color: '#5C544E', fontSize: '18px', fontWeight: '600' },
    content: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: '16px', padding: '32px', overflowY: 'auto', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', border: '1px solid #EAE6DF' }
};