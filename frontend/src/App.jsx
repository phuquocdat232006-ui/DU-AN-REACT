import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // Nhớ thay link này bằng link Render của Đạt sau khi deploy backend nhé!
  const API_URL = "https://backend-my-app-zy2y.onrender.com/api/tasks";

  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTasks(res.data);
    } catch (err) { console.log("Lỗi kết nối:", err); }
  };

  useEffect(() => {
    (async () => {
      await fetchTasks();
    })();
  }, []);

  const addTask = async () => {
    if (!input.trim()) return;
    await axios.post(API_URL, { title: input });
    setInput("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchTasks();
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <h1 style={{ color: '#1a73e8' }}>Dự Án Cuối Khóa Của Đạt 🚀</h1>
      <input 
        style={{ padding: '10px', width: '250px', borderRadius: '5px', border: '1px solid #ddd' }}
        value={input} onChange={(e) => setInput(e.target.value)} 
        placeholder="Việc cần làm..."
      />
      <button style={{ padding: '10px 20px', marginLeft: '10px', cursor: 'pointer' }} onClick={addTask}>Thêm</button>
      <div style={{ marginTop: '20px' }}>
        {tasks.map(t => (
          <div key={t._id} style={{ background: '#f4f4f4', padding: '10px', width: '350px', margin: '5px auto', display: 'flex', justifyContent: 'space-between' }}>
            <span>{t.title}</span>
            <button onClick={() => deleteTask(t._id)} style={{ color: 'red', border: 'none', cursor: 'pointer' }}>Xóa</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;