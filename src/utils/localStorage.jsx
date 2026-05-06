export const getExpenses = () => {
  let data = localStorage.getItem("expenses");
  let expenses = data ? JSON.parse(data) : [];
  return expenses
};

export const saveExpenses = (data) => {
  localStorage.setItem("expenses", JSON.stringify(data));
};