import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function QuizCard({ quiz }) {
  const { user } = useAuth();

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col justify-between border border-gray-100 hover:-translate-y-1">
      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">{quiz.title}</h3>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">
          {quiz.description || 'No description provided.'}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full">
            📋 {quiz.questions.length} Questions
          </span>
          <span className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">
            👤 {quiz.createdBy?.username || 'Unknown'}
          </span>
          <span className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">
            📅 {formatDate(quiz.createdAt)}
          </span>
        </div>
      </div>
      {user ? (
        <Link
          to={`/quizzes/${quiz._id}/take`}
          className="block text-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-xl transition"
        >
          Take Quiz →
        </Link>
      ) : (
        <Link
          to="/login"
          className="block text-center bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 px-4 rounded-xl transition"
        >
          Login to Take Quiz
        </Link>
      )}
    </div>
  );
}