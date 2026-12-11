
//! Expense Tracker using useReducer.

import { useReducer, useState } from "react";

function reducer(state, action) {

  switch (action.type) {

    case "ADD":
      return [...state, action.payload];

    case "DELETE":
      return state.filter(item => item.id !== action.payload);

    default:
      return state;
  }
}

function App() {

  const [transactions, dispatch] = useReducer(reducer, []);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const addTransaction = () => {

    if (!title.trim() || !amount || Number(amount) <= 0) return;

    dispatch({
      type: "ADD",
      payload: {
        id: Date.now(),
        title,
        amount: Number(amount),
        type
      }
    });

    setTitle("");
    setAmount("");
  };

  const income = transactions
    .filter(item => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const expense = transactions
    .filter(item => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  return (
    <div>

      <h1>Expense Tracker</h1>

      <h3>Income: ₹{income}</h3>
      <h3>Expense: ₹{expense}</h3>
      <h2>Balance: ₹{income - expense}</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />

      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <button onClick={addTransaction}>Add</button>

      <h3>Transactions</h3>

      {transactions.map(item => (
        <div key={item.id}>

          <span>
            {item.title} - ₹{item.amount} ({item.type})
          </span>

          <button onClick={() => dispatch({
            type: "DELETE",
            payload: item.id
          })}>
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default App;
