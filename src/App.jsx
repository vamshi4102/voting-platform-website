import React from 'react'
import {BrowserRouter as Router, Routes,Route} from "react-router-dom"
import Login from './screens/Login'
import Polls from "./screens/Polls"
import PollDetails from './screens/PollDetails'

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/polls' element={<Polls />} />
        <Route path='/poll' element={<PollDetails />} />
      </Routes>
    </Router>
  )
}

export default App
