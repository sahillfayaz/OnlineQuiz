const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  quizId:  { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true },
  userId:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  score:   { type: Number, required: true },
  total:   { type: Number, required: true },
  answers: [{ type: Number }], // selected option indexes
}, { timestamps: true });

module.exports = mongoose.model('Result', resultSchema);