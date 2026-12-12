import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, deleteTodo } from './redux/todoSlice'


const TodoApp = () => {

    const [task, setTask] = useState("")
    const { todos } = useSelector((data) => data.myTodo)

    const dispatch = useDispatch()

    const handleAddTodo = () => {
        if(task.trim() === "") return

        dispatch(addTodo(task))

        setTask("")
    }

  return (
    <div>
        <h2>Todo- App</h2>

        <input onClick={(e) => setTask(e.target.value)} value={task} type="text" placeholder='Enter task'/>

        <button onClick={handleAddTodo}>Add Task</button>

        <ul>
            {todos.map((item, index) => (
                <div key={index}>
                    {item}
                    <button onClick={() => dispatch(deleteTodo(index))}>Delete</button>
                </div>
            ))}
        </ul>
    </div>
  )
}

export default TodoApp