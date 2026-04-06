import React, { useState } from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie, Cell
} from "recharts";
import "./index.css";

const mockData = [
  { id: 1, date: "2026-04-01", amount: 5000, category: "Salary", type: "income" },
  { id: 2, date: "2026-04-02", amount: 1200, category: "Food", type: "expense" },
  { id: 3, date: "2026-04-03", amount: 800, category: "Transport", type: "expense" },
  { id: 4, date: "2026-04-04", amount: 2000, category: "Freelance", type: "income" },
];

const COLORS = ["#0088FE", "#FF8042", "#00C49F"];

function App() {
  const [transactions, setTransactions] = useState(mockData);
  const [filter, setFilter] = useState("all");
  const [role, setRole] = useState("viewer");

  const income = transactions.filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions.filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  const filtered = filter === "all"
    ? transactions
    : transactions.filter(t => t.type === filter);

  const categoryData = Object.values(
    transactions.reduce((acc, t) => {
      if (t.type === "expense") {
        acc[t.category] = acc[t.category] || { name: t.category, value: 0 };
        acc[t.category].value += t.amount;
      }
      return acc;
    }, {})
  );

  const highestCategory = categoryData.sort((a, b) => b.value - a.value)[0];

  return (
    <div className="container">

      <h1>Finance Dashboard</h1>

      <select onChange={(e) => setRole(e.target.value)}>
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>

      <div className="grid">
        <div className="card">Balance: ₹{balance}</div>
        <div className="card">Income: ₹{income}</div>
        <div className="card">Expenses: ₹{expense}</div>
      </div>

      <div className="grid">
        <div className="card">
          <LineChart width={300} height={200} data={transactions}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="amount" />
          </LineChart>
        </div>

        <div className="card">
          <PieChart width={300} height={200}>
            <Pie data={categoryData} dataKey="value" nameKey="name">
              {categoryData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </div>
      </div>

      <div className="card">
        <h2>Transactions</h2>

        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {role === "admin" && (
          <button onClick={() =>
            setTransactions([
              ...transactions,
              {
                id: Date.now(),
                date: "2026-04-06",
                amount: 1000,
                category: "Misc",
                type: "expense"
              }
            ])
          }>
            Add Transaction
          </button>
        )}

        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(t => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>{t.amount}</td>
                <td>{t.category}</td>
                <td>{t.type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h2>Insights</h2>
        <p>Highest Spending: {highestCategory?.name || "N/A"}</p>
        <p>Total Transactions: {transactions.length}</p>
      </div>

    </div>
  );
}

export default App;
