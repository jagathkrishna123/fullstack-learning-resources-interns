import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increaseLimit, increment, reset } from './redux/counterSlice'

const MyApp = () => {

    const {count, maxLimit} = useSelector((data) => data.myCounter)
    const dispatch = useDispatch()


  return (
    <div>
        <p>Couter App</p>
        <p>Count : {count}</p>
        <p>maxLimit : {maxLimit}</p>

        <button onClick={() => dispatch(increment())}>Increment</button>
        <button onClick={() => dispatch(decrement())}>Decrement</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
        <button onClick={() => dispatch(increaseLimit())}>Inc Limit</button>

    </div>
  )
}

export default MyApp