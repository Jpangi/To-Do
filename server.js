//Imports//
require('dotenv').config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const  methodOverride = require('method-override');
const path = require('path');



//Connections
mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', ()=>{
    console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
})

const Todo = require('./models/to-do')






//////////////////////////////////////
//           Middleware                //
//////////////////////////////////////
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride('_method'))

//Routes
app.get("/todo", async (req, res) => {
  try {
    const todo = await Todo.find();
    res.render("index.ejs", {todo});
  } catch (error) {
    console.error(error);
    res.send("Error fetching todos");
  }
});

// Post route
app.get("/todo/new", async (req, res) => {
  try {
    res.render("newTodo.ejs");
  } catch (error) {
    console.error(error);
    res.send("Error fetching todos");
  }
});

app.post("/todo", async (req, res) => {
  if (req.body.isComplete === "on") {
    req.body.isComplete = true;
  } else {
    req.body.isComplete = false;
  }
  await Todo.create(req.body);
  res.redirect("/todo"); 
});

//Delete route
app.delete('/todo/:todoId', async (req, res)=>{
    await Todo.findByIdAndDelete(req.params.todoId)
    res.redirect('/todo')
})





const PORT = process.env.PORT
app.listen(PORT, (req,res)=>{
    console.log(`Listening on PORT: ${PORT}`);
})