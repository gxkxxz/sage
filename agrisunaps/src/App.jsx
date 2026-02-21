import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import TextDiagnosis from './pages/TextDiagnosis';
import ImageDiagnosis from './pages/ImageDiagnosis';

import { LanguageProvider } from './context/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/text" element={<TextDiagnosis />} />
          <Route path="/image" element={<ImageDiagnosis />} />
        </Routes>
      </Router>

      <footer style={{
        padding: '2rem',
        textAlign: 'center',
        marginTop: 'auto',
        color: 'var(--text-light)',
        borderTop: '1px solid var(--accent)'
      }}>
        <p>© 2026 agrisunaps AI. Protecting nature with technology.</p>
      </footer>
    </LanguageProvider>
  );
}

export default App;
