const express = require('express');
const router = express.Router();
const Result = require('../models/Result');
const Quiz = require('../models/Quiz');
const auth = require('../middleware/auth');

// SUBMIT QUIZ
router.post('/', auth, async (req, res) => {
  try {
    const { quizId, answers } = req.body;
    const quiz = await Quiz.findById(quizId);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

    let score = 0;
    quiz.questions.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) score++;
    });

    const result = await Result.create({
      quizId,
      userId: req.user.id,
      score,
      total: quiz.questions.length,
      answers,
    });

    res.status(201).json({
      score,
      total: quiz.questions.length,
      questions: quiz.questions,
      answers,
      resultId: result._id,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET MY RESULTS
router.get('/me', auth, async (req, res) => {
  try {
    const results = await Result.find({ userId: req.user.id })
      .populate('quizId', 'title')
      .sort({ createdAt: -1 });
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;