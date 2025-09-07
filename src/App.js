import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Gallery from './components/Gallery';
import Contact from './components/Contact';

export default function App() {
  const navStyle = {
    display: 'flex',
    gap: '12px',
    padding: '12px 16px',
    borderBottom: '1px solid #e5e7eb',
    background: '#f6f0f0ff'
  };

  const linkStyle = {color: '#111827', fontWeight: 500 };

  return (
    <>
      <nav style={navStyle}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/About" style={linkStyle}>About</Link>
        <Link to="/Gallery" style={linkStyle}>Gallery</Link>
        <Link to="/Contact" style={linkStyle}>Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Gallery" element={<Gallery />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
    </>
  );
}
