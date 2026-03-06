import { useState, useEffect } from 'react';
import api from '../api/axios';
import QuizCard from '../components/QuizCard';

export default function QuizList() {
  const [quizzes, setQuizzes] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/quizzes')
      .then((res) => setQuizzes(res.data))
      .catch(() => setError('Failed to load quizzes.'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = quizzes.filter((q) =>
    q.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Browse Quizzes 📚</h1>
          <p className="text-gray-500 mt-1">{quizzes.length} quiz{quizzes.length !== 1 ? 'zes' : ''} available</p>
        </div>
        <input
          type="text"
          placeholder="🔍 Search quizzes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full sm:w-64"
        />
      </div>

      {loading && (
        <div className="text-center py-20 text-gray-400 text-lg">Loading quizzes...</div>
      )}
      {error && (
        <div className="text-center py-20 text-red-500">{error}</div>
      )}
      {!loading && !error && filtered.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <div className="text-5xl mb-4">😕</div>
          <p className="text-lg">No quizzes found. Be the first to create one!</p>
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((quiz) => (
          <QuizCard key={quiz._id} quiz={quiz} />
        ))}
      </div>
    </div>
  );
}