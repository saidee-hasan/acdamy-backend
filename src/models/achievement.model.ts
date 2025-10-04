import mongoose, { Document, Schema } from 'mongoose';

export interface IAchievement extends Document {
  student: mongoose.Types.ObjectId;
  title: string;
  description: string;
  type: 'completion' | 'diamond' | 'progress' | 'streak';
  badge: string;
  earnedAt: Date;
  criteria: {
    target: number;
    achieved: number;
  };
  createdAt: Date;
}

const achievementSchema = new Schema<IAchievement>({
  student: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['completion', 'diamond', 'progress', 'streak'],
    required: true
  },
  badge: {
    type: String, // URL to badge image
    required: true
  },
  earnedAt: {
    type: Date,
    default: Date.now
  },
  criteria: {
    target: {
      type: Number,
      required: true
    },
    achieved: {
      type: Number,
      required: true
    }
  }
}, {
  timestamps: true
});

export default mongoose.model<IAchievement>('Achievement', achievementModel);