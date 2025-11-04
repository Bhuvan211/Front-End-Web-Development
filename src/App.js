// App.js - Main entry point for the React app
// Handles routing, theme, and global state
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar'; // Top navigation bar
import MainEditor from './MainEditor'; // Main text editor
import TemplatePanel from './TemplatePanel'; // Template picker
import Dashboard from './Dashboard'; // Dashboard page
import ImageConverter from './ImageConverter'; // Image conversion tool
import './App.css';
import { ThemeProvider, CssBaseline } from '@mui/material'; // MUI theme and baseline
import { getTheme } from './theme'; // Custom theme function

function App() {
  // State for the main editor text
  const [editorText, setEditorText] = React.useState('');
  // State for login status
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  // State for light/dark theme
  const [theme, setTheme] = React.useState('light');

  // Handler to insert a template into the editor
  const handleTemplate = (templateContent) => {
    setEditorText(templateContent);
  };

  // Placeholder auth handlers
  const handleLogin = () => {
    alert('Login is a placeholder. Real authentication would use Firebase/Auth0/etc.');
    setIsLoggedIn(true);
  };
  const handleSignup = () => {
    alert('Signup is a placeholder. Real authentication would use Firebase/Auth0/etc.');
    setIsLoggedIn(true);
  };
  const handleLogout = () => {
    alert('Logged out!');
    setIsLoggedIn(false);
  };

  // Toggle between light and dark theme
  const handleToggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  // ThemeProvider provides the MUI theme to all components
  // CssBaseline resets browser styles for consistency
  // Router handles navigation between pages
  return (
    <ThemeProvider theme={getTheme(theme)}>
      <CssBaseline />
      <Router>
        <div className={`App ${theme}-theme`}>
          {/* Top navigation bar */}
          <Navbar
            isLoggedIn={isLoggedIn}
            onLogin={handleLogin}
            onSignup={handleSignup}
            onLogout={handleLogout}
            theme={theme}
            onToggleTheme={handleToggleTheme}
          />
          {/* Define routes for dashboard, image converter, and editor */}
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/image-converter" element={<ImageConverter />} />
            <Route
              path="/"
              element={
                <div style={{ position: 'relative', minHeight: '80vh' }}>
                  <MainEditor text={editorText} setText={setEditorText} />
                  <TemplatePanel onTemplate={handleTemplate} />
                </div>
              }
            />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
