const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Kết nối MongoDB của Đạt
const MONGO_URI = "mongodb+srv://dat107411:Huypolo789@cluster0.ymjdyro.mongodb.net/todo_db?retryWrites=true&w=majority";

mongoose.connect(MONGO_URI)
    .then(() => console.log("✅ Backend: Đã kết nối MongoDB!"))
    .catch(err => console.error("❌ Backend: Lỗi MongoDB:", err));

const Task = mongoose.model('Task', new mongoose.Schema({ title: String }));

app.get('/api/tasks', async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

app.post('/api/tasks', async (req, res) => {
    const newTask = new Task({ title: req.body.title });
    await newTask.save();
    res.json(newTask);
});

app.delete('/api/tasks/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Xóa thành công" });
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`🚀 Server đang chạy ở port ${PORT}`));

