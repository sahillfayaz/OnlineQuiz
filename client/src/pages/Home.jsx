import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Hero */}
      <section className="text-center py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <span className="text-6xl mb-6 block">🧠</span>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4 leading-tight">
            Welcome to <span className="text-indigo-600">QuizMaker</span>
          </h1>
          {user ? (
            <p className="text-xl text-gray-600 mb-8">Welcome back, <strong>{user.username}</strong>! Ready to quiz? 🎉</p>
          ) : (
            <p className="text-xl text-gray-600 mb-8">Create, share, and take quizzes effortlessly.</p>
          )}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/create"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-2xl text-lg transition shadow-lg hover:shadow-indigo-300"
            >
              ✏️ Create a Quiz
            </Link>
            <Link
              to="/quizzes"
              className="bg-white hover:bg-gray-50 text-indigo-600 font-bold py-4 px-8 rounded-2xl text-lg transition shadow-lg border-2 border-indigo-200"
            >
              🔍 Browse Quizzes
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 pb-20 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { icon: '📝', title: 'Create Quizzes', desc: 'Build custom quizzes with multiple-choice questions in minutes.' },
          { icon: '🔗', title: 'Share Instantly', desc: 'Share your quiz link with friends, classmates, or colleagues.' },
          { icon: '🏆', title: 'Track Scores', desc: 'Get immediate feedback and see how you scored on every quiz.' },
        ].map((f) => (
          <div key={f.title} className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition">
            <div className="text-4xl mb-3">{f.icon}</div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">{f.title}</h3>
            <p className="text-gray-500 text-sm">{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}