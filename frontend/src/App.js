import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  const fetchTasks = async () => {
    const res = await axios.get('http://13.238.154.240:5001/api/tasks');
    setTasks(res.data);
  };

  useEffect(() => { fetchTasks(); }, []);

  const addTask = async () => {
    if (!title.trim()) return;
    await axios.post('http://13.238.154.240:5001/api/tasks', { title });
    setTitle('');
    fetchTasks();
  };

  const toggleTask = async (id, completed) => {
    await axios.put(`http://13.238.154.240:5001/api/tasks/${id}`, { completed: !completed });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://13.238.154.240:5001/api/tasks/${id}`);
    fetchTasks();
  };

  const done = tasks.filter(t => t.completed).length;
  const percent = tasks.length === 0 ? 0 : Math.round((done / tasks.length) * 100);

  return (
    <div className="app-bg">
      <div className="card">
        <div className="header">
          <span className="logo">✨</span>
          <h1>My Tasks</h1>
          <p>Stay focused, stay productive 💜</p>
        </div>

        <div className="stats">
          <div><b>{tasks.length}</b><span>Total</span></div>
          <div><b>{done}</b><span>Done</span></div>
          <div><b>{tasks.length - done}</b><span>Pending</span></div>
        </div>

        <div className="progress-bar"><div style={{width: `${percent}%`}}></div></div>
        <p className="percent">{percent}% completed 🎉</p>

        <div className="input-row">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
            placeholder="✍️ Type a new task..."
          />
          <button className="add-btn" onClick={addTask}>+ Add</button>
        </div>

        <div className="list">
          {tasks.length === 0 && <p className="empty">No tasks yet. Add your first one! 🚀</p>}
          {tasks.map((task) => (
            <div key={task._id} className={`task ${task.completed ? 'done' : ''}`}>
              <label>
                <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task._id, task.completed)} />
                <span>{task.title}</span>
              </label>
              <button className="del-btn" onClick={() => deleteTask(task._id)}>🗑️</button>
            </div>
          ))}
        </div>
      </div>
      <p className="footer">Made with 💜 by Rinsha</p>
    </div>
  );
}
export default App;