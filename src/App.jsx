import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BuilderPage from './pages/BuilderPage';
import AdminPage from './pages/AdminPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans print:bg-white print:min-h-0">
        <header className="bg-white border-b border-slate-200 px-6 py-4 shadow-sm print:hidden">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent">
              ProResume
            </h1>
            <nav className="flex gap-4">
              <a href="/" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Builder</a>
              <a href="/admin" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Admin</a>
            </nav>
          </div>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto p-6 print:p-0 print:max-w-none">
          <Routes>
            <Route path="/" element={<BuilderPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
