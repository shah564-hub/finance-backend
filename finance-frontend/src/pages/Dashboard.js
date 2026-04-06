import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [summary, setSummary] = useState({});
  const [categories, setCategories] = useState({});
  const [recent, setRecent] = useState([]);

  useEffect(() => {
  API.get("/dashboard").then((res) => {
    console.log("DASHBOARD DATA:", res.data); // 👈 ADD THIS
    setSummary(res.data);
  });

  API.get("/dashboard/categories").then((res) => setCategories(res.data));
  API.get("/dashboard/recent").then((res) => setRecent(res.data));
}, []);

  return (
  <div style={{ padding: "20px" }}>
    <h1>Finance Dashboard</h1>

      <h3>Summary</h3>
      <p>Income: {summary?.totalIncome || 0}</p>
      <p>Expense: {summary?.totalExpense || 0}</p>
      <p>Balance: {summary?.balance || 0}</p>
      <hr />

      <h3>Categories</h3>
      {Object.entries(categories).map(([key, val]) => (
        <p key={key}>{key}: {val}</p>
      ))}
       <hr />

      <h3>Recent</h3>
      {recent.map((r) => (
        <p key={r._id}>{r.category} - {r.amount}</p>
      ))}
    </div>
  );
   <hr />
}

export default Dashboard;