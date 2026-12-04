import React, { useState } from "react";

const TodoComponent = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([])


  function handleDelete (indx) {
    const updatedTodo = todos.filter((item, index) => index !== indx )
    setTodos(updatedTodo)
  }


  function handleAddTodo () {
    setTodos([...todos, task])
    setTask("")
  }

  return (
    <div>
      <input
        onChange={(e) => setTask(e.target.value)}
        value={task}
        type="text"
        placeholder="Enter task"
      />
      <button onClick={handleAddTodo}>ADD</button>

      <div>
        {todos.map((item, indx) => (
            <div key={indx}>
                <p>{item}</p>
                <button onClick={() => handleDelete(indx)}>delete</button>
            </div>
        ))}
      </div>
    </div>
  );
};

export default TodoComponent;







// VAISHNAV