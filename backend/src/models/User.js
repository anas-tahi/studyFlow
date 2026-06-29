import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  language: { type: String, default: 'en', enum: ['en', 'es', 'fr', 'ar'] },
  university: { type: String, default: '' },
  avatar: { type: String, default: '' },
  aiConfig: {
    provider: { type: String, enum: ['gemini', 'openai', 'claude', ''], default: '' },
    apiKey: { type: String, default: '' }
  }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
