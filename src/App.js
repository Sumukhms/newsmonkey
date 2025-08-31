import './App.css';
import React from 'react';
import Navbar from './components/Navbar';
import News from './components/News';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Footer from './components/Footer';

const App = () => {
  const pageSize = 6;
  // GNews uses "topics" instead of "categories"
  const topics = ["general", "world", "nation", "business", "technology", "entertainment", "sports", "science", "health"];

  return (
    <Router>
      <Navbar />
      <Routes>
        {topics.map((topic) => (
          <Route
            key={topic} // Added key prop to fix React warning
            exact
            path={topic === "general" ? "/" : `/${topic}`}
            element={<News pageSize={pageSize} country="us" category={topic} />}
          />
        ))}
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;