import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./screens/Login";
import Polls from "./screens/Polls";
import AddPoll from "./screens/AddPoll";
import PollDetails from "./screens/PollDetails";
import { AuthProvider } from "./context/AuthContext";
import SecureCheck from "./utils/secure-check";
import { PollProvider } from "./context/PollContext";
function App() {
  return (
    <AuthProvider>
      <PollProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route element={<SecureCheck />}>
            <Route path="/polls" element={<Polls />} />
            <Route path="/poll" element={<PollDetails />} />
            <Route path="/add-poll" element={<AddPoll />} />
          </Route>
        </Routes>
      </Router>
      </PollProvider>
    </AuthProvider>
  );
}

export default App;
