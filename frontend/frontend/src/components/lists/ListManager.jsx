import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ConfirmModal } from '../ui/ConfirmModal';

export const ListManager = ({ onSelectList, selectedListId }) => {
    const [lists, setLists] = useState([]);
    const [newListName, setNewListName] = useState('');
    const [loading, setLoading] = useState(true);
    const [listToDelete, setListToDelete] = useState(null);
    
    // Nuevos estados para la edición
    const [editingListId, setEditingListId] = useState(null);
    const [editName, setEditName] = useState('');

    useEffect(() => {
        const fetchLists = async () => {
            try {
                const response = await axios.get('/lists');
                setLists(response.data);
            } catch {
                toast.error('Error al cargar las listas');
            } finally {
                setLoading(false);
            }
        };
        fetchLists();
    }, []);

    const handleCreateList = async (e) => {
        e.preventDefault();
        if (!newListName.trim()) return;
        try {
            const response = await axios.post('/lists', { name: newListName });
            setLists([...lists, response.data]);
            setNewListName('');
            toast.success('Lista creada');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error al crear la lista');
        }
    };

    // Función para guardar el nuevo nombre
    const handleRenameSubmit = async (listId) => {
        if (!editName.trim()) {
            setEditingListId(null);
            return;
        }
        try {
            const response = await axios.patch(`/lists/${listId}`, { name: editName });
            setLists(lists.map(l => l._id === listId ? response.data : l));
            toast.success('Lista renombrada');
        } catch {
            toast.error('Error al renombrar la lista');
        } finally {
            setEditingListId(null);
        }
    };

    const executeDelete = async () => {
        if (!listToDelete) return;
        try {
            await axios.delete(`/lists/${listToDelete}`);
            setLists(lists.filter(l => l._id !== listToDelete));
            if (selectedListId === listToDelete) onSelectList(null);
            toast.success('Lista eliminada correctamente');
        } catch {
            toast.error('Error al eliminar la lista');
        } finally {
            setListToDelete(null);
        }
    };

    if (loading) return <div style={styles.loading}>Cargando listas...</div>;

    return (
        <div style={styles.container}>
            <form onSubmit={handleCreateList} style={styles.form}>
                <input
                    type="text"
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    placeholder="Nueva lista..."
                    style={styles.input}
                    maxLength={30}
                />
                <button type="submit" style={styles.addButton}>+</button>
            </form>

            <ul style={styles.listContainer}>
                {lists.length === 0 ? (
                    <p style={styles.emptyText}>No tienes listas aún.</p>
                ) : (
                    lists.map(list => (
                        <li 
                            key={list._id} 
                            style={{
                                ...styles.listItem,
                                backgroundColor: selectedListId === list._id ? '#E8F3EE' : 'transparent', // Verde menta pastel
                                borderLeft: selectedListId === list._id ? '4px solid #A3C9B8' : '4px solid transparent'
                            }}
                        >
                            {/* Si estamos editando esta lista, mostramos un input. Si no, mostramos el texto */}
                            {editingListId === list._id ? (
                                <input 
                                    type="text"
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    onBlur={() => handleRenameSubmit(list._id)} // Guarda al perder el foco
                                    onKeyDown={(e) => e.key === 'Enter' && handleRenameSubmit(list._id)} // Guarda al pulsar Enter
                                    style={styles.editInput}
                                    autoFocus
                                />
                            ) : (
                                <span 
                                    style={styles.listName} 
                                    onClick={() => onSelectList(list._id)}
                                >
                                    📋 {list.name}
                                </span>
                            )}
                            
                            <div style={styles.actions}>
                                <button 
                                    onClick={() => {
                                        setEditingListId(list._id);
                                        setEditName(list.name);
                                    }} 
                                    style={styles.iconBtn}
                                    title="Renombrar lista"
                                >
                                    ✏️
                                </button>
                                <button 
                                    onClick={() => setListToDelete(list._id)}
                                    style={styles.iconBtn}
                                    title="Borrar lista"
                                >
                                    🗑️
                                </button>
                            </div>
                        </li>
                    ))
                )}
            </ul>

            <ConfirmModal 
                isOpen={listToDelete !== null}
                title="Eliminar Lista"
                message="¿Estás seguro? Se eliminarán todas las tareas asociadas."
                onConfirm={executeDelete}
                onCancel={() => setListToDelete(null)}
            />
        </div>
    );
};

const styles = {
    container: { display: 'flex', flexDirection: 'column', gap: '20px' },
    loading: { color: '#A09893', fontStyle: 'italic', padding: '10px', textAlign: 'center' },
    form: { display: 'flex', gap: '8px' },
    input: { flex: 1, padding: '12px', borderRadius: '10px', border: '1px solid #EAE6DF', fontSize: '14px', backgroundColor: '#FDFCFB', color: '#5C544E', outline: 'none' },
    editInput: { flex: 1, padding: '4px 8px', borderRadius: '6px', border: '1px solid #A3C9B8', fontSize: '14px', outline: 'none', marginRight: '8px' },
    addButton: { padding: '10px 18px', backgroundColor: '#A9DEF9', color: '#4A7C9D', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold', fontSize: '18px', transition: 'transform 0.1s' },
    listContainer: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' },
    listItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s' },
    listName: { flex: 1, fontWeight: '500', color: '#5C544E' },
    actions: { display: 'flex', gap: '4px' },
    iconBtn: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '15px', opacity: 0.6, padding: '6px', borderRadius: '6px', transition: 'background-color 0.2s' },
    emptyText: { color: '#A09893', fontSize: '14px', textAlign: 'center', marginTop: '20px' }
};