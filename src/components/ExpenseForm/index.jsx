import { useState } from "react";
import "./index.css";

const ExpenseForm = ({ onAdd }) => {
  const [form, setForm] = useState({
    description: "",
    amount: "",
    category: "Food",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const newExpense = {
      ...form,
      id: Date.now(),
    };

    onAdd(newExpense);

    setForm({ description: "", amount: "", category: "Food" });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Add Expense</h3>

      <input
        placeholder="Description"
        value={form.description}
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />

      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) =>
          setForm({ ...form, amount: e.target.value })
        }
      />

      <select
        value={form.category}
        onChange={(e) =>
          setForm({ ...form, category: e.target.value })
        }
      >
        <option>Food</option>
        <option>Transport</option>
        <option>Entertainment</option>
        <option>Utilities</option>
        <option>Health</option>
      </select>

      <button type="submit">Add</button>
    </form>
  );
};

export default ExpenseForm;