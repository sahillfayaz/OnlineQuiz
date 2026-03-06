import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-indigo-700 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-tight">
          🧠 QuizMaker
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-indigo-200 transition">Home</Link>
          <Link to="/quizzes" className="hover:text-indigo-200 transition">Quizzes</Link>
          {user && (
            <Link to="/create" className="bg-white text-indigo-700 px-4 py-1.5 rounded-full hover:bg-indigo-100 transition font-semibold">
              + Create Quiz
            </Link>
          )}
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-indigo-200">Hi, {user.username}!</span>
              <button onClick={handleLogout} className="bg-indigo-500 hover:bg-indigo-400 px-4 py-1.5 rounded-full transition">
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-3">
              <Link to="/login" className="hover:text-indigo-200 transition">Login</Link>
              <Link to="/register" className="bg-white text-indigo-700 px-4 py-1.5 rounded-full hover:bg-indigo-100 transition font-semibold">
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-indigo-800 px-4 py-4 flex flex-col gap-3 text-sm font-medium">
          <Link to="/" onClick={() => setMenuOpen(false)} className="hover:text-indigo-200">Home</Link>
          <Link to="/quizzes" onClick={() => setMenuOpen(false)} className="hover:text-indigo-200">Quizzes</Link>
          {user && (
            <Link to="/create" onClick={() => setMenuOpen(false)} className="hover:text-indigo-200">+ Create Quiz</Link>
          )}
          {user ? (
            <>
              <span className="text-indigo-300">Hi, {user.username}!</span>
              <button onClick={handleLogout} className="text-left text-red-300 hover:text-red-200">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="hover:text-indigo-200">Login</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="hover:text-indigo-200">Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}