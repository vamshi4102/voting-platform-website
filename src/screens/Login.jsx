import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import "./styles/login.css";
import { useAuth } from "../context/AuthContext";
function Login() {
  const { token, setToken, loginNow, createAccount } = useAuth();
  if (token) {
    return <Navigate to={"/polls"} replace />;
  }

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isRegister, setIsRegister] = useState(false);

  const handleForm = (e) => {
    e.preventDefault();
    if (email === "" || password === "") {
      alert("email,password is required!");
      return;
    } else {
      if (isRegister) {
        createAccount({ email, password, name });
      } else {
        loginNow({ email, password });
      }
    }
  };

  return (
    <div className="container-fluid login">
      <div className="row">
        <div className="col-md-8"></div>
        <div className="col-md-4 bg-white p-4 login-form">
          <h1>Login</h1>
          <form onSubmit={handleForm}>
            {isRegister && (
              <div class="mb-3">
                <label for="fullname" class="form-label">
                  Full name
                </label>
                <input
                  type="text"
                  class="form-control"
                  id="fullname"
                  onChange={(text) => setName(text.target.value)}
                  value={name}
                  aria-describedby="emailHelp"
                />
              </div>
            )}
            <div class="mb-3">
              <label for="exampleInputEmail1" class="form-label">
                Email address
              </label>
              <input
                type="email"
                class="form-control"
                id="exampleInputEmail1"
                onChange={(text) => setEmail(text.target.value)}
                value={email}
                aria-describedby="emailHelp"
              />
            </div>
            <div class="mb-3">
              <label for="exampleInputPassword1" class="form-label">
                Password
              </label>
              <input
                type="password"
                class="form-control"
                id="exampleInputPassword1"
                onChange={(text) => setPassword(text.target.value)}
                value={password}
              />
            </div>
            <button type="submit" class="btn btn-primary">
              Submit
            </button>
          </form>
          <p>
            {isRegister ? "" : "Don't"} have an account?{" "}
            <button
              className="btn btn-outline"
              onClick={() => setIsRegister(!isRegister)}
            >
              {isRegister ? "Login" : "Register"} now
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
