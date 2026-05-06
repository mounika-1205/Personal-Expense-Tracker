import { useState, useEffect } from "react";
import Header from "./components/Header/index.jsx";
import Summary from "./components/Summary/index.jsx";
import ExpenseForm from "./components/ExpenseForm/index.jsx";
import ExpenseList from "./components/ExpenseList/index.jsx";
import Chart from "./components/Chart/index.jsx";
import Login from "./components/Login/index.jsx";
import { getExpenses, saveExpenses } from "./utils/localStorage";
import './App.css'


function App() {
  const [expenses, setExpenses] = useState([]);
  const [loggedIn, setLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const data = getExpenses();
    setExpenses(data);
  }, []);

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  const handleLogin = (email) => {
    setLoggedIn(true);
    setUserEmail(email);
  };

  const addExpense = (expense) => {
    setExpenses([expense, ...expenses]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  if (!loggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <Header />
      <p>Welcome, {userEmail}</p>

      <Summary expenses={expenses} />

      <div className="main">
        <Chart expenses={expenses} />
        <ExpenseForm onAdd={addExpense} />
      </div>

      <ExpenseList expenses={expenses} onDelete={deleteExpense} />
    </div>
  );
}

export default App;