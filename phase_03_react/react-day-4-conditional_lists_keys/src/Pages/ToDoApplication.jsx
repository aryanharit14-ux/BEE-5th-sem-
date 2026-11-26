import React, { useState } from "react";

const TodoApplication = () => {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]);

  const handleSubmit = () => {
    if (title.trim() === "") return; // ignore empty input

    const newTodo = {
      id: Date.now(), // unique id for key + delete
      task: title,
      status: false,
    };

    setTodos([...todos, newTodo]);
    setTitle(""); // clear the input after adding
  };

  const handleDelete = (id) => {
    const updatedTodos = todos.filter((el) => el.id !== id);
    setTodos(updatedTodos);
  };

  return (
    <div>
      <h1>TodoApplication</h1>
      <div>
        <input
          type="text"
          placeholder="Enter your task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={handleSubmit}>Submit</button>
      </div>
      <div>
        {todos.map((el) => (
          <div key={el.id}>
            <h1>{el.task}</h1>
            <button onClick={() => handleDelete(el.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoApplication;