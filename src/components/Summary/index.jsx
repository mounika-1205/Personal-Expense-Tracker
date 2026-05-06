import "./index.css";

const Summary = ({ expenses }) => {
  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const avg = expenses.length ? total / expenses.length : 0;

  return (
    <div className="summary">
      <div>Total: ₹{total}</div>
      <div>Transactions: {expenses.length}</div>
      <div>Avg: ₹{avg.toFixed(2)}</div>
    </div>
  );
};

export default Summary;