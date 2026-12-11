
import { useReducer } from "react";

function reducer(state, action) {

  switch (action.type) {

    case "INCREMENT":
      return {
        ...state,
        count: state.count + state.maxLimit
      };

    case "DECREMENT":
      return {
        ...state,
        count: state.count - 1
      };

    case "INCREASE-LIMIT":
      return {
        ...state,
        maxLimit: state.maxLimit + 5
      };

    default:
      return state;
  }
}

function Counter() {

  const [state, dispatch] = useReducer(reducer, {
    count: 0,
    maxLimit: 10
  });

  return (
    <div>

      <h1>Counter App</h1>

      <h2>{state.count}</h2>

      <button onClick={() => dispatch({ type: "INCREMENT" })}>
        Increment
      </button>

      <button onClick={() => dispatch({ type: "DECREMENT" })}>
        Decrement
      </button>

      <button onClick={() => dispatch({ type: "INCREASE-LIMIT" })}>
        Increase Limit ({state.maxLimit})
      </button>

    </div>
  );
}

export default Counter;
