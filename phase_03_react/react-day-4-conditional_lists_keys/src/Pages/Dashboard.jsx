import React from "react";
import Students from "./Students";

const Dashboard = ({ onLogout }) => {
  return (
    <div>
      <h1>Dashboard</h1>
      <button onClick={onLogout}>Logout</button>
      <h2>Students List</h2>
      <Students />
    </div>
  );
};

export default Dashboard;