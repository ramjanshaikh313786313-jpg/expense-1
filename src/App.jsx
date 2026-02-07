import { useState } from "react";
import "./App.css";
function App() {
  const [name, setName] = useState("");
  const [expense, setExpense] = useState("");
  const [expenses, setExpenses] = useState([]);

  const addExpense = () => {
    setExpenses([
      ...expenses,
      { name: name, expense: expense }
    ]);

    // clear inputs
    setName("");
    setExpense("");
  };

  return (
    <>
      <h1>Total budget : 10000</h1>

      <label>Name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /> <br></br>

      <label>Expense</label>
      <input
        type="number"
        value={expense}
        onChange={(e) => setExpense(e.target.value)}
      />
      <br /> <br></br>

      <button onClick={addExpense}>Add</button>

      <h2>Expenses</h2>
      <div style={{ display: "flex", gap: "10px" }}>
        {expenses.map((v, i) => (
          <div key={i} style={{ border: "2px solid black", padding: "10px" }}>
            <p>Name = {v.name}</p>
            <p>Expense = {v.expense}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
