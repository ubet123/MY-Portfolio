import React from 'react';
import Navbar from './components/Navbar';
import Header from './components/Header';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AnimatedCursor from './components/AnimatedCursor';
import './index.css';

function App() {
  return (
    <>
      <AnimatedCursor />
      <div className="app-backdrop" aria-hidden="true" />
      <Navbar />
      <main>
        <Header />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
