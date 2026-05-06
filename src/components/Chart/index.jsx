import "./index.css";

const Chart = ({ expenses }) => {
  const categories = ["Food", "Transport", "Entertainment", "Utilities", "Health"];

  // Calculate totals
  const totals = {};
  categories.forEach((cat) => (totals[cat] = 0));

  expenses.forEach((e) => {
    totals[e.category] += Number(e.amount);
  });

  // Find max value for scaling
  const maxValue = Math.max(...Object.values(totals), 1);

  return (
    <div className="chart">
      <h3>Spending by Category</h3>

      <div className="chart-bars">
        {categories.map((cat) => {
          const value = totals[cat];
          const height = (value / maxValue) * 150; // scale height

          return (
            <div key={cat} className="bar-wrapper">
              <div
                className={`bar ${cat.toLowerCase()}`}
                style={{ height: `${height}px` }}
              ></div>

              <span className="amount">₹{value}</span>
              <span className="label">{cat}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Chart;