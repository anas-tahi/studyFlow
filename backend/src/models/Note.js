import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  content: { type: String, default: '' },
  subject: { type: String, default: 'General' },
  tags: [{ type: String }],
  color: { type: String, default: '#1a1a2e' },
  isPinned: { type: Boolean, default: false },
  groupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', default: null }
}, { timestamps: true });

export default mongoose.model('Note', noteSchema);
