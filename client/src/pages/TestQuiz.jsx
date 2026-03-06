import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function TakeQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/quizzes/${id}`)
      .then((res) => {
        setQuiz(res.data);
        setAnswers(new Array(res.data.questions.length).fill(-1));
      })
      .catch(() => setError('Failed to load quiz.'))
      .finally(() => setLoading(false));
  }, [id]);

  const selectAnswer = (optionIndex) => {
    const updated = [...answers];
    updated[current] = optionIndex;
    setAnswers(updated);
  };

  const handleNext = () => setCurrent((prev) => prev + 1);

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const res = await api.post('/results', { quizId: id, answers });
      navigate(`/quizzes/${id}/results`, { state: { result: res.data } });
    } catch (err) {
      setError('Failed to submit quiz. Please try again.');
      setSubmitting(false);
    }
  };

  if (loading) return <div className="text-center py-20 text-gray-400 text-lg">Loading quiz...</div>;
  if (error) return <div className="text-center py-20 text-red-500">{error}</div>;
  if (!quiz) return null;

  const q = quiz.questions[current];
  const progress = ((current + 1) / quiz.questions.length) * 100;
  const optionLabels = ['A', 'B', 'C', 'D'];
  const isLast = current === quiz.questions.length - 1;

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span className="font-semibold text-indigo-600">{quiz.title}</span>
          <span>Question {current + 1} of {quiz.questions.length}</span>
        </div>
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">{q.question}</h2>

        <div className="space-y-3">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => selectAnswer(i)}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl border-2 font-medium text-left transition-all ${
                answers[current] === i
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-md'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-indigo-300 hover:bg-indigo-50'
              }`}
            >
              <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                answers[current] === i ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'
              }`}>
                {optionLabels[i]}
              </span>
              {opt}
            </button>
          ))}
        </div>

        <div className="mt-8 flex justify-between items-center">
          <span className="text-sm text-gray-400">
            {answers[current] === -1 ? 'Select an answer to continue' : '✅ Answer selected'}
          </span>
          {isLast ? (
            <button
              onClick={handleSubmit}
              disabled={answers[current] === -1 || submitting}
              className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-3 rounded-xl transition disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : '🏁 Submit Quiz'}
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={answers[current] === -1}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-3 rounded-xl transition disabled:opacity-50"
            >
              Next →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}