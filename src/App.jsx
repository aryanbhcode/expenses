import { useState } from "react";
import "./App.css";

function ExpenseList({ expenses }) {
  return (
    <ul>
      {expenses.map((expense) => (
        <li key={expense.id}>
          {expense.description}: ${expense.amount.toFixed(2)}
        </li>
      ))}
    </ul>
  );
}

function App() {
  const [money, setMoney] = useState("");
  const [desc, setDesc] = useState("");
  const [expenses, setExpenses] = useState([]);

  const total = expenses.reduce((acc, expense) => {
    return acc + expense.amount;
  }, 0);

  const addExpense = () => {
    if (desc.trim() === "" || isNaN(money) || Number(money) <= 0) {
      alert("Please enter a valid description and amount greater than 0");
      return;
    }

    const newExpense = {
      id: Date.now(),
      description: desc,
      amount: Number(money),
    };

    setExpenses((prevExpenses) => [...prevExpenses, newExpense]);

    setMoney("");
    setDesc("");
  };

  return (
    <div className="container">
      <h1 id="this">Expenses Calculator</h1>

      <input
        type="text"
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />
      <input
        type="text"
        placeholder="Amount"
        value={money}
        onChange={(e) => setMoney(e.target.value)}
      />

      <button
        onClick={(e) => {
          addExpense();
        }}
      >
        Add Expense
      </button>

      <ExpenseList expenses={expenses} />

      <h1 id="that">Total: ${total.toFixed(2)}</h1>
    </div>
  );
}

export default App;
