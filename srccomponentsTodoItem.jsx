const TodoItem = ({ task }) => {
  return (
    <li style={{ padding: '10px', borderBottom: '1px solid #ddd', listStyle: 'none' }}>
      {task.title}
    </li>
  );
};

export default TodoItem;