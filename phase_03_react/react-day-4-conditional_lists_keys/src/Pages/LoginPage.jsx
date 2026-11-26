import React from "react";

const LoginPage = ({ onLogin }) => {
  return (
    <div>
      <h1>Login Page</h1>
      <p>Please log in to continue.</p>
      <button onClick={onLogin}>Login</button>
    </div>
  );
};

export default LoginPage;