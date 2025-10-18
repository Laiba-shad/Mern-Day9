// 2. Todo List
// Goal: Build a basic todo list where user can:
// - Add todo (string)
// - Delete a todo
// - Mark as completed (toggle)

// Use: useState, proper types for Todo object, array manipulation

import React, { useState } from "react";

const Todo = () => {
  type Todo = {
    id: number;
    text: string;
    completed: boolean;
  };
  const [task, setTask] = useState<Todo[]>([
    { id: 1, text: "that work", completed: true },
    { id: 2, text: "this work", completed: true },
  ]);
  const [newTask, setnewTask] = useState("");

  const handleAdd = () => {
    if (newTask.trim() === "") return;
    const newTodo = {
      id: Date.now(),
      text: newTask,
      completed: false,
    };
    setTask([...task, newTodo]);
    setnewTask("");
  };

  const handleDelete = (id:number) => {
    setTask(task.filter((todo) => todo.id !== id));
  };
  const handleToogle = (id:number) => {
    setTask(
      task.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };
  const handleEdit = () => {
setTask(
  task.map((todo)=> 
 todo.text('')
  )

)

  }

  return (
    <div>
      <h2>Task List</h2>
      <input
        type="text"
        value={newTask}
        placeholder="Ceate Task"
        onChange={(e) => setnewTask(e.target.value)}
      />
      <button onClick={handleAdd}>+</button>
      <input type="checkbox" />
      <br />
      <ul>
        {task.map((todo) => (
          <li key={todo.id}>
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                margin: 10,
              }}
            >
              {todo.text}
            </span>

            <button onClick={() => handleToogle(todo.id)}>
              {todo.completed ? "UnDone" : "Done"}{" "}
            </button>
            <button onClick={() => handleDelete(todo.id)}>Delete </button>
          </li>
        ))}
      </ul>
      {/* {task && (
        <div>
          <h3>Your task are</h3>
          <p>{newTask}</p>
        </div>
      )} */}
    </div>
  );
};

export default Todo;
