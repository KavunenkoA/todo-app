import TodoList from './components/TodoList';

const TASKS = [
  { id: 1, title: 'Вивчити React Props' },
  { id: 2, title: 'Налаштувати Vite' },
  { id: 3, title: 'Зробити деплой на GitHub' },
];

function App() {
  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', fontFamily: 'Arial' }}>
      <h1>Мій Список Задач</h1>
      <TodoList tasks={TASKS} />
    </div>
  );
}

export default App;