import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  status: { type: String, default: 'In Progress' },
  progress: { type: Number, default: 0 },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  members: [{ type: String }],
  deadline: { type: Date },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Project', projectSchema);
