import './App.css';
import React from 'react';
import Navbar from './components/Navbar';
import News from './components/News';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Footer from './components/Footer';

const App = () => {
  const pageSize = 6;
  const categories = ["general", "business", "entertainment", "health", "science", "sports", "technology"];

  return (
    <Router>
      <Navbar />
      <Routes>
        {categories.map((category) => (
          <Route
            exact
            path={category === "general" ? "/" : `/${category}`}
            element={<News key={category} pageSize={pageSize} country="us" category={category} />}
          />
        ))}
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;