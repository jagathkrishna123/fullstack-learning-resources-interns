
//! counter App using useReducer hook

import { useReducer } from "react";

const initialState = 0;

function reducer(state, action) {

  switch (action.type) {

    case "INCREMENT":
      return state + 1;

    case "DECREMENT":
      return state - 1;

    case "RESET":
      return initialState;

    default:
      return state;
  }

}

function Counter() {

  const [count, dispatch] = useReducer( reducer, initialState );

  return (
    <div>

      <h1>{count}</h1>

      <button onClick={() => dispatch({ type: "INCREMENT" })}>
        Increment
      </button>

      <button onClick={() => dispatch({ type: "DECREMENT" })}>
        Decrement
      </button>

      <button onClick={() => dispatch({ type: "RESET" })}>
        Reset
      </button>

    </div>
  );
}

export default Counter;





// NOTE 

// The reducer receives two arguments:
    // - state: Current state.
    // - action: What operation should happen?



// User clicks a button (Increment).

// dispatch() sends an action to the reducer.

// The reducer checks the action type.

// The reducer performs the operation and returns the new state.

// React updates the state and re-renders the UI.