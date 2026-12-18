import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://13.210.52.210:5001/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [filter, setFilter] = useState('all');

  const loadTasks = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setTasks(data);
    } catch (err) { console.log(err); }
  };

  useEffect(() => { loadTasks(); }, []);

  const addTask = async () => {
    if (!title.trim()) return;
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, priority })
    });
    setTitle(''); loadTasks();
  };

  const deleteTask = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadTasks();
  };

  const toggleTask = async (id) => {
    await fetch(`${API_URL}/${id}/toggle`, { method: 'PUT' });
    loadTasks();
  };

  const done = tasks.filter(t => t.completed).length;
  const total = tasks.length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  const shown = tasks.filter(t => {
    if (filter === 'all') return true;
    if (filter === 'done') return t.completed;
    if (filter === 'todo') return !t.completed;
    return true;
  });

  return (
    <div className="sun-bg">
      <div className="sun-card">
        <div className="top-row">
          <div>
            <p className="hello">Hello, Pooja ☀️</p>
            <h1>Today's Tasks</h1>
            <p className="sub">Let's make today productive ✨</p>
          </div>
          <div className="circle">{percent}%</div>
        </div>

        <div className="add-box">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What do you want to do today?"
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
          />
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="high">🔴 High</option>
            <option value="medium">🟡 Medium</option>
            <option value="low">🟢 Low</option>
          </select>
          <button onClick={addTask}>Add +</button>
        </div>

        <div className="filters">
          <button className={filter==='all'?'on':''} onClick={()=>setFilter('all')}>All {total}</button>
          <button className={filter==='todo'?'on':''} onClick={()=>setFilter('todo')}>To Do {total-done}</button>
          <button className={filter==='done'?'on':''} onClick={()=>setFilter('done')}>Done {done}</button>
        </div>

        <ul>
          {shown.map((task) => (
            <li key={task._id} className={task.completed ? 'is-done' : ''}>
              <button className="check" onClick={() => toggleTask(task._id)}>
                {task.completed ? '✔️' : '○'}
              </button>
              <span className="task-title">{task.title}</span>
              <span className={`pill ${task.priority || 'medium'}`}>{task.priority || 'medium'}</span>
              <button className="del" onClick={() => deleteTask(task._id)}>✕</button>
            </li>
          ))}
        </ul>
        {shown.length === 0 && <p className="empty">No tasks yet! Add one above 🌸</p>}
      </div>
      <p className="foot">Made with 💖 by Pooja</p>
    </div>
  );
}
export default App;
