import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./screens/Login";
import Polls from "./screens/Polls";
import PollDetails from "./screens/PollDetails";
import { AuthProvider } from "./context/AuthContext";
import SecureCheck from "./utils/secure-check";
function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route element={<SecureCheck />}>
            <Route path="/polls" element={<Polls />} />
            <Route path="/poll" element={<PollDetails />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
