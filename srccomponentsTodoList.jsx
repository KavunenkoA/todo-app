import TodoItem from './TodoItem';

const TodoList = ({ tasks }) => {
  return (
    <ul style={{ padding: 0 }}>
      {tasks.map((task) => (
        <TodoItem key={task.id} task={task} />
      ))}
    </ul>
  );
};

export default TodoList;