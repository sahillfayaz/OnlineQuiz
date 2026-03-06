import { useLocation, useNavigate, Link } from 'react-router-dom';

export default function QuizResults() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const result = state?.result;

  if (!result) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 text-lg mb-4">No results found.</p>
        <Link to="/quizzes" className="text-indigo-600 font-semibold hover:underline">← Back to Quizzes</Link>
      </div>
    );
  }

  const { score, total, questions, answers } = result;
  const percentage = Math.round((score / total) * 100);
  const optionLabels = ['A', 'B', 'C', 'D'];

  const barColor = percentage >= 70 ? 'bg-green-500' : percentage >= 40 ? 'bg-yellow-400' : 'bg-red-500';
  const message = percentage >= 70 ? 'Excellent! 🎉' : percentage >= 40 ? 'Good job! 👍' : 'Keep practicing! 💪';

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      {/* Score Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center mb-8">
        <div className="text-5xl mb-3">{percentage >= 70 ? '🏆' : percentage >= 40 ? '👍' : '📚'}</div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-1">{message}</h1>
        <p className="text-6xl font-black text-indigo-600 my-4">{score} <span className="text-3xl text-gray-400 font-normal">/ {total}</span></p>
        <p className="text-gray-500 text-lg mb-4">{percentage}% correct</p>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-4 mb-6">
          <div className={`${barColor} h-4 rounded-full transition-all duration-700`} style={{ width: `${percentage}%` }} />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={() => navigate('/quizzes')} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl transition">
            Browse More Quizzes
          </button>
          <button onClick={() => navigate('/create')} className="bg-white border-2 border-indigo-200 text-indigo-600 font-bold px-6 py-3 rounded-xl hover:bg-indigo-50 transition">
            Create a Quiz
          </button>
        </div>
      </div>

      {/* Answer Review */}
      <h2 className="text-xl font-bold text-gray-900 mb-4">📋 Answer Review</h2>
      <div className="space-y-4">
        {questions.map((q, i) => {
          const userAnswer = answers[i];
          const isCorrect = userAnswer === q.correctAnswer;
          return (
            <div key={i} className={`bg-white rounded-2xl shadow-md p-5 border-l-4 ${isCorrect ? 'border-green-500' : 'border-red-400'}`}>
              <p className="font-semibold text-gray-800 mb-3">
                <span className="text-gray-400 text-sm mr-2">Q{i + 1}.</span>
                {q.question}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, oi) => {
                  const isUserChoice = oi === userAnswer;
                  const isCorrectChoice = oi === q.correctAnswer;
                  let bg = 'bg-gray-50 border-gray-200 text-gray-600';
                  if (isCorrectChoice) bg = 'bg-green-50 border-green-400 text-green-700 font-semibold';
                  if (isUserChoice && !isCorrect) bg = 'bg-red-50 border-red-400 text-red-700 font-semibold';
                  return (
                    <div key={oi} className={`flex items-center gap-3 px-4 py-2.5 rounded-lg border ${bg} text-sm`}>
                      <span className="font-bold w-5">{optionLabels[oi]}</span>
                      <span className="flex-1">{opt}</span>
                      {isCorrectChoice && <span>✅</span>}
                      {isUserChoice && !isCorrect && <span>❌</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}