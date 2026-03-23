const TodoItem = ({ task, onDelete }) => {
  return (
    <li style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      padding: '10px', 
      borderBottom: '1px solid #ddd',
      alignItems: 'center'
    }}>
      <span>{task.title}</span>
      <button 
        onClick={() => onDelete(task.id)} 
        style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '4px' }}
      >
        Видалити
      </button>
    </li>
  );
};

export default TodoItem;