import ExpenseItem from "../ExpenseItem/index.jsx";
import "./index.css";

const ExpenseList = ({ expenses, onDelete }) => {
  return (
    <div className="list">
      <h3>Transactions</h3>
      {expenses.map((item) => (
        <ExpenseItem
          key={item.id}
          item={item}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ExpenseList;