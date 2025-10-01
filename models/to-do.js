const mongoose = require('mongoose')

const ToDoSchema = new mongoose.Schema({
    task: String,
    isComplete: Boolean,
})

const Todo = mongoose.model('Todo', ToDoSchema);

module.exports = Todo;