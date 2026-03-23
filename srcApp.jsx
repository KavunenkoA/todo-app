import { useState } from 'react';
import TodoList from './components/TodoList';

function App() {
  // Використовуємо Hook useState для керування списком
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Вивчити React Hooks' },
    { id: 2, title: 'Налаштувати видалення задач' }
  ]);
  const [inputValue, setInputValue] = useState('');

  // Функція додавання
  const addTask = () => {
    if (inputValue.trim() === '') return;
    const newTask = {
      id: Date.now(), // генеруємо унікальний id
      title: inputValue
    };
    setTasks([...tasks, newTask]);
    setInputValue(''); // очищуємо поле вводу
  };

  // Функція видалення
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', fontFamily: 'Arial', textAlign: 'center' }}>
      <h1>Мій Todo List</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Що потрібно зробити?"
          style={{ padding: '8px', marginRight: '5px' }}
        />
        <button onClick={addTask} style={{ padding: '8px 15px', cursor: 'pointer' }}>
          Додати
        </button>
      </div>

      <TodoList tasks={tasks} onDelete={deleteTask} />
    </div>
  );
}

export default App;