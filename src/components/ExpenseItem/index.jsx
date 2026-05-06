import "./index.css";

const ExpenseItem = ({ item, onDelete }) => {
  return (
    <div className="item">
      <span>{item.description}</span>
      <span>{item.category}</span>
      <span>₹{item.amount}</span>
      <button onClick={() => onDelete(item.id)}>X</button>
    </div>
  );
};

export default ExpenseItem;