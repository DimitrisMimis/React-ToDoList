import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = () => {
    if (task.trim() === '') return;
    const newTask = { text: task, completed: false };
    setTasks([...tasks, newTask]);
    setTask('');
  };

  const toggleTask = (index) => {
    const updatedTasks = tasks.map((t, i) =>
      i === index ? { ...t, completed: !t.completed } : t
    );
    setTasks(updatedTasks);
  };

  const moveTaskUp = (index) => {
    if (index === 0) return;
    const newTasks = [...tasks];
    [newTasks[index - 1], newTasks[index]] = [newTasks[index], newTasks[index - 1]];
    setTasks(newTasks);
  };
  
  const moveTaskDown = (index) => {
    if (index === tasks.length - 1) return;
    const newTasks = [...tasks];
    [newTasks[index + 1], newTasks[index]] = [newTasks[index], newTasks[index + 1]];
    setTasks(newTasks);
  };  

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div className="app">
      <h1 className="title">To-Do App</h1>

      <div className="input-area">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && task.trim() !== "") {
              handleAddTask();
            }
          }}
          placeholder="Free your mind here..."
          className="task-input"
        />
        <button onClick={handleAddTask} className="add-btn">
          +
        </button>
      </div>

      <ul className="task-list">
        {tasks.map((t, index) => (
          <li key={index} className="task-item">
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggleTask(index)}
            />
            <span className={t.completed ? 'completed' : ''}>{t.text}</span>
            <div className="task-buttons">
            <button
          onClick={() => moveTaskUp(index)}
          disabled={index === 0} 
        >
          ▲
        </button>
        <button
          onClick={() => moveTaskDown(index)}
          disabled={index === tasks.length - 1} 
        >
          ▼
        </button>
            </div>
            <button onClick={() => deleteTask(index)} className="delete-btn">
              ⓧ
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

