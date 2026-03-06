import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const emptyQuestion = () => ({ question: '', options: ['', '', '', ''], correctAnswer: 0 });

export default function CreateQuiz() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState([emptyQuestion()]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const addQuestion = () => setQuestions([...questions, emptyQuestion()]);

  const removeQuestion = (i) => {
    if (questions.length === 1) return;
    setQuestions(questions.filter((_, idx) => idx !== i));
  };

  const updateQuestion = (i, val) => {
    const updated = [...questions];
    updated[i].question = val;
    setQuestions(updated);
  };

  const updateOption = (qi, oi, val) => {
    const updated = [...questions];
    updated[qi].options[oi] = val;
    setQuestions(updated);
  };

  const setCorrect = (qi, val) => {
    const updated = [...questions];
    updated[qi].correctAnswer = val;
    setQuestions(updated);
  };

  const validate = () => {
    if (!title.trim()) return 'Quiz title is required.';
    for (let i = 0; i < questions.length; i++) {
      if (!questions[i].question.trim()) return `Question ${i + 1} text is empty.`;
      for (let j = 0; j < 4; j++) {
        if (!questions[i].options[j].trim()) return `Question ${i + 1}, Option ${String.fromCharCode(65 + j)} is empty.`;
      }
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) { setError(validationError); return; }
    setError('');
    setLoading(true);
    try {
      await api.post('/quizzes', { title, description, questions });
      navigate('/quizzes');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create quiz.');
    } finally {
      setLoading(false);
    }
  };

  const optionLabels = ['A', 'B', 'C', 'D'];

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Create a Quiz ✏️</h1>
      <p className="text-gray-500 mb-8">Build your quiz with multiple-choice questions.</p>

      {error && <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 mb-6 text-sm">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Quiz Info */}
        <div className="bg-white rounded-2xl shadow-md p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Quiz Title *</label>
            <input
              type="text" value={title} onChange={(e) => setTitle(e.target.value)} required
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="e.g. General Knowledge Quiz"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Description (optional)</label>
            <textarea
              value={description} onChange={(e) => setDescription(e.target.value)} rows={2}
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
              placeholder="A brief description of your quiz..."
            />
          </div>
        </div>

        {/* Questions */}
        {questions.map((q, qi) => (
          <div key={qi} className="bg-white rounded-2xl shadow-md p-6 space-y-4 border-l-4 border-indigo-500">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-gray-800">Question {qi + 1}</h3>
              <button
                type="button" onClick={() => removeQuestion(qi)}
                disabled={questions.length === 1}
                className="text-red-400 hover:text-red-600 text-sm disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ✕ Remove
              </button>
            </div>

            <textarea
              value={q.question} onChange={(e) => updateQuestion(qi, e.target.value)} rows={2}
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
              placeholder="Enter your question here..."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {q.options.map((opt, oi) => (
                <div key={oi} className="flex items-center gap-3">
                  <input
                    type="radio" name={`correct-${qi}`} checked={q.correctAnswer === oi}
                    onChange={() => setCorrect(qi, oi)}
                    className="accent-indigo-600 w-4 h-4 cursor-pointer"
                    title="Mark as correct answer"
                  />
                  <span className="bg-indigo-100 text-indigo-700 text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full flex-shrink-0">
                    {optionLabels[oi]}
                  </span>
                  <input
                    type="text" value={opt} onChange={(e) => updateOption(qi, oi, e.target.value)}
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    placeholder={`Option ${optionLabels[oi]}`}
                  />
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400">🔘 Select the radio button next to the correct answer</p>
          </div>
        ))}

        <button
          type="button" onClick={addQuestion}
          className="w-full border-2 border-dashed border-indigo-300 text-indigo-600 font-semibold py-3 rounded-2xl hover:bg-indigo-50 transition"
        >
          + Add Question
        </button>

        <button
          type="submit" disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl text-lg transition shadow-lg disabled:opacity-60"
        >
          {loading ? 'Creating Quiz...' : '🚀 Publish Quiz'}
        </button>
      </form>
    </div>
  );
}