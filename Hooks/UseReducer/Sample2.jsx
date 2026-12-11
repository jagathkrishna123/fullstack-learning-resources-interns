
//! Todo App using useReducer hook

import { useReducer, useState } from "react";

function reducer(state, action) {

  switch (action.type) {

    case "ADD":
      return [...state, {
        id: Date.now(),
        text: action.payload,
        completed: false
      }];

    case "DELETE":
      return state.filter(todo => todo.id !== action.payload);

    case "TOGGLE":
      return state.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );

    default:
      return state;
  }
}

function App() {

  const [todos, dispatch] = useReducer(reducer, []);
  const [task, setTask] = useState("");

  const addTodo = () => {
    if (!task.trim()) return;

    dispatch({
      type: "ADD",
      payload: task
    });

    setTask("");
  };

  return (
    <div>

      <h1>Todo App</h1>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={addTodo}>Add</button>

      {todos.map(todo => (

        <div key={todo.id}>

          <span
            onClick={() => dispatch({
              type: "TOGGLE",
              payload: todo.id
            })}
            style={{
              textDecoration: todo.completed
                ? "line-through"
                : "none"
            }}
          >
            {todo.text}
          </span>

          <button onClick={() => dispatch({
            type: "DELETE",
            payload: todo.id
          })}>
            Delete
          </button>

        </div>

      ))}

    </div>
  );
}

export default App;
