import mongoose, { Document, Schema } from 'mongoose';

export interface IDiamond extends Document {
  user: mongoose.Types.ObjectId;
  amount: number;
  type: 'earned' | 'spent';
  source: 'video' | 'assignment' | 'course_completion' | 'early_access' | 'resubmission';
  reference: mongoose.Types.ObjectId; // Video, Assignment, Course ID
  description: string;
  earnedAt: Date;
  createdAt: Date;
}

const diamondSchema = new Schema<IDiamond>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  type: {
    type: String,
    enum: ['earned', 'spent'],
    required: true
  },
  source: {
    type: String,
    enum: ['video', 'assignment', 'course_completion', 'early_access', 'resubmission'],
    required: true
  },
  reference: {
    type: Schema.Types.ObjectId,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  earnedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

export default mongoose.model<IDiamond>('Diamond', diamondSchema);