import './App.css';
import React, { Component } from 'react';
import Navbar from './components/Navbar';
import News from './components/News';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Footer from './components/Footer';

export default class App extends Component {
  constructor() {
    super();
    this.state = {
      mode: 'light',
    };
  }

  toggleMode = () => {
    if (this.state.mode === 'light') {
      this.setState({ mode: 'dark' });
      document.body.style.backgroundColor = '#042743';
      document.body.style.color = 'white';
    } else {
      this.setState({ mode: 'light' });
      document.body.style.backgroundColor = 'white';
      document.body.style.color = '#042743';
    }
  };

  render() {
    return (
      <Router>
        <Navbar mode={this.state.mode} toggleMode={this.toggleMode} />
        <Routes>
          <Route exact path="/" element={<News key="general" pageSize={6} country="us" category="general" />} />
          <Route exact path="/business" element={<News key="business" pageSize={6} country="us" category="business" />} />
          <Route exact path="/entertainment" element={<News key="entertainment" pageSize={6} country="us" category="entertainment" />} />
          <Route exact path="/health" element={<News key="health" pageSize={6} country="us" category="health" />} />
          <Route exact path="/science" element={<News key="science" pageSize={6} country="us" category="science" />} />
          <Route exact path="/sports" element={<News key="sports" pageSize={6} country="us" category="sports" />} />
          <Route exact path="/technology" element={<News key="technology" pageSize={6} country="us" category="technology" />} />
        </Routes>
        <Footer />
      </Router>
    );
  }
}
