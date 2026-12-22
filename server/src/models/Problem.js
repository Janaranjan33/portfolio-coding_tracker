import mongoose from 'mongoose';
const problemSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 160 },
  topic: { type: String, required: true, trim: true, maxlength: 80 },
  difficulty: { type: String, enum: ['Easy','Medium','Hard'], required: true },
  platform: { type: String, enum: ['LeetCode','HackerRank','CodeChef','Codeforces','Other'], default: 'Other' },
  url: { type: String, default: '', trim: true, maxlength: 500 },
  solvedAt: { type: Date, required: true, default: Date.now }
}, { timestamps: true });
export default mongoose.model('Problem', problemSchema);
