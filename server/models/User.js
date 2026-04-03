import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    index: true   // CRITICAL: Enables fast lookups on email field
  },
  password: {
    type: String,
    required: true
  },
  avatar: String
}, { timestamps: true });

export default mongoose.model('User', userSchema);
