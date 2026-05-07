import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ConfirmModal } from '../ui/ConfirmModal';

export const TaskManager = ({ listId }) => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    
    // Estados para el formulario de nueva tarea
    const [newTaskText, setNewTaskText] = useState('');
    const [priority, setPriority] = useState('medium');
    const [reminderAt, setReminderAt] = useState('');
    
    // Estado para el modal de borrado
    const [taskToDelete, setTaskToDelete] = useState(null);

    // Cargar tareas cada vez que cambie la lista seleccionada
    useEffect(() => {
        if (!listId) return;

        const fetchTasks = async () => {
            setLoading(true);
            try {
                const response = await axios.get(`/tasks?listId=${listId}`);
                setTasks(response.data);
            } catch {
                toast.error('Error al cargar las tareas');
            } finally {
                setLoading(false);
            }
        };

        fetchTasks();
    }, [listId]);

    const handleCreateTask = async (e) => {
        e.preventDefault();
        if (!newTaskText.trim()) return;

        try {
            const response = await axios.post('/tasks', {
                listId,
                text: newTaskText,
                priority,
                reminderAt: reminderAt ? new Date(reminderAt).toISOString() : null
            });
            setTasks([...tasks, response.data]);
            setNewTaskText('');
            setPriority('medium');
            setReminderAt('');
            toast.success('Tarea añadida');
        } catch {
            toast.error('Error al crear la tarea');
        }
    };

    const handleToggleComplete = async (task) => {
        try {
            const response = await axios.patch(`/tasks/${task._id}`, {
                completed: !task.completed
            });
            // Actualizamos la tarea en nuestra lista local
            setTasks(tasks.map(t => t._id === task._id ? response.data : t));
        } catch {
            toast.error('Error al actualizar la tarea');
        }
    };

    const executeDelete = async () => {
        if (!taskToDelete) return;
        try {
            await axios.delete(`/tasks/${taskToDelete}`);
            setTasks(tasks.filter(t => t._id !== taskToDelete));
            toast.success('Tarea eliminada');
        } catch {
            toast.error('Error al eliminar la tarea');
        } finally {
            setTaskToDelete(null);
        }
    };

    // Función auxiliar para los colores de prioridad
    const getPriorityColor = (p) => {
        if (p === 'high') return { bg: '#FFC8C8', text: '#A13D3D' }; // Rojo pastel
        if (p === 'medium') return { bg: '#FDE4CF', text: '#8A6726' }; // Amarillo/Naranja pastel
        return { bg: '#D8E2DC', text: '#3D6B4F' }; // Verde pastel
    };

    if (!listId) {
        return (
            <div style={styles.noSelection}>
                <h3 style={{ color: '#888' }}>👈 Selecciona una lista para ver o añadir tareas</h3>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            {/* Formulario para añadir tareas */}
            <form onSubmit={handleCreateTask} style={styles.formCard}>
                <input
                    type="text"
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                    placeholder="¿Qué necesitas hacer? (Mínimo 3 letras)"
                    style={styles.mainInput}
                    required
                    minLength={3}
                    maxLength={120}
                />
                <div style={styles.formRow}>
                    <select value={priority} onChange={(e) => setPriority(e.target.value)} style={styles.select}>
                        <option value="low">Prioridad Baja</option>
                        <option value="medium">Prioridad Media</option>
                        <option value="high">Prioridad Alta</option>
                    </select>
                    <input 
                        type="datetime-local" 
                        value={reminderAt} 
                        onChange={(e) => setReminderAt(e.target.value)} 
                        style={styles.input}
                    />
                    <button type="submit" style={styles.addButton}>Añadir Tarea</button>
                </div>
            </form>

            {/* Lista de tareas */}
            {loading ? (
                <div style={styles.loading}>Cargando tareas...</div>
            ) : tasks.length === 0 ? (
                <p style={styles.emptyText}>No hay tareas en esta lista. ¡Añade la primera!</p>
            ) : (
                <ul style={styles.taskList}>
                    {tasks.map(task => (
                        <li key={task._id} style={{...styles.taskItem, opacity: task.completed ? 0.6 : 1}}>
                            <div style={styles.taskLeft}>
                                <input 
                                    type="checkbox" 
                                    checked={task.completed}
                                    onChange={() => handleToggleComplete(task)}
                                    style={styles.checkbox}
                                />
                                <span style={{ textDecoration: task.completed ? 'line-through' : 'none', fontSize: '16px' }}>
                                    {task.text}
                                </span>
                            </div>
                            
                            <div style={styles.taskRight}>
                                {/* Etiqueta de prioridad visual */}
                                <span style={{...styles.priorityBadge, backgroundColor: getPriorityColor(task.priority)}}>
                                    {task.priority === 'high' ? 'Alta' : task.priority === 'medium' ? 'Media' : 'Baja'}
                                </span>
                                
                                {task.reminderAt && (
                                    <span style={styles.reminderBadge} title={new Date(task.reminderAt).toLocaleString()}>
                                        ⏰ Recordatorio
                                    </span>
                                )}

                                <button onClick={() => setTaskToDelete(task._id)} style={styles.deleteBtn}>
                                    🗑️
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            <ConfirmModal 
                isOpen={taskToDelete !== null}
                title="Eliminar Tarea"
                message="¿Estás seguro de que deseas borrar esta tarea?"
                onConfirm={executeDelete}
                onCancel={() => setTaskToDelete(null)}
            />
        </div>
    );
};

const styles = {
    container: { display: 'flex', flexDirection: 'column', gap: '24px', height: '100%' },
    noSelection: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', textAlign: 'center' },
    formCard: { backgroundColor: '#FFFFFF', padding: '24px', borderRadius: '16px', border: '1px solid #EAE6DF', boxShadow: '0 4px 15px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', gap: '16px' },
    mainInput: { padding: '14px', borderRadius: '10px', border: '1px solid #EAE6DF', fontSize: '15px', width: '100%', boxSizing: 'border-box', backgroundColor: '#FDFCFB', color: '#5C544E', outline: 'none' },
    formRow: { display: 'flex', gap: '12px', flexWrap: 'wrap' },
    input: { padding: '10px', borderRadius: '10px', border: '1px solid #EAE6DF', backgroundColor: '#FDFCFB', color: '#5C544E', outline: 'none' },
    select: { padding: '10px', borderRadius: '10px', border: '1px solid #EAE6DF', backgroundColor: '#FDFCFB', color: '#5C544E', outline: 'none', cursor: 'pointer' },
    addButton: { padding: '10px 20px', backgroundColor: '#A9DEF9', color: '#4A7C9D', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold', marginLeft: 'auto', transition: 'transform 0.1s' },
    loading: { color: '#A09893', fontStyle: 'italic', textAlign: 'center', marginTop: '20px' },
    emptyText: { color: '#A09893', textAlign: 'center', marginTop: '40px', fontSize: '16px' },
    taskList: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' },
    taskItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFFFFF', padding: '16px 20px', borderRadius: '12px', border: '1px solid #EAE6DF', transition: 'opacity 0.2s, transform 0.1s' },
    taskLeft: { display: 'flex', alignItems: 'center', gap: '16px', flex: 1 },
    checkbox: { transform: 'scale(1.4)', cursor: 'pointer', accentColor: '#A3C9B8' }, // Da un toque verde al check nativo
    taskRight: { display: 'flex', alignItems: 'center', gap: '16px' },
    priorityBadge: { padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', letterSpacing: '0.5px' },
    reminderBadge: { backgroundColor: '#F0EBE1', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', color: '#7D746D', fontWeight: '500' },
    deleteBtn: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', opacity: 0.5, padding: '4px', transition: 'opacity 0.2s' }
};