import React, { useState } from "react";

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div>
      {isLoggedIn ? (
        <div>
          <h1>Welcome Back!</h1>

          <p>You are successfully logged in.</p>

          <button onClick={handleLogout}>
            Logout
          </button>
        </div>
      ) : (
        <div>
          <h1>Welcome!</h1>

          <p>Please log in to continue.</p>

          <button onClick={handleLogin}>
            Login
          </button>
        </div>
      )}
    </div>
  );
}

export default LoginStatus;