import React from "react";
import { Alert } from "antd";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>MERN Project Alert Example</h2>

      <Alert
        message="Login Successful"
        description="Welcome back to the MERN app!"
        type="success"
        showIcon
        closable
      />
    </div>
  );
}

export default App;
