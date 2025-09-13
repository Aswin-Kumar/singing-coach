import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Record from './pages/Record';
import Home from './pages/Home';
import Result from './pages/Result';

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Home</Link> | <Link to="/record">Record</Link>
      </nav>
      <Routes>
        <Route path="/record" element={<Record />} />
        <Route path="/" element={<Home />} />
        <Route path="/results" element={<Result />} />
      </Routes>
    </Router>
  );
}

export default App;
