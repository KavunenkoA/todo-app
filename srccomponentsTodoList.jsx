import TodoItem from './TodoItem';

const TodoList = ({ tasks, onDelete }) => {
  return (
    <ul style={{ padding: 0 }}>
      {tasks.length === 0 ? <p>Список порожній</p> : 
        tasks.map((task) => (
          <TodoItem key={task.id} task={task} onDelete={onDelete} />
        ))
      }
    </ul>
  );
};

export default TodoList;