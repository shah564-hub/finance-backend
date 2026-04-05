import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [summary, setSummary] = useState({});
  const [categories, setCategories] = useState({});
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    API.get("/dashboard").then((res) => setSummary(res.data));
    API.get("/dashboard/categories").then((res) => setCategories(res.data));
    API.get("/dashboard/recent").then((res) => setRecent(res.data));
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      <h3>Summary</h3>
      <p>Income: {summary.totalIncome}</p>
      <p>Expense: {summary.totalExpense}</p>
      <p>Balance: {summary.balance}</p>

      <h3>Categories</h3>
      {Object.entries(categories).map(([key, val]) => (
        <p key={key}>{key}: {val}</p>
      ))}

      <h3>Recent</h3>
      {recent.map((r) => (
        <p key={r._id}>{r.category} - {r.amount}</p>
      ))}
    </div>
  );
}

export default Dashboard;