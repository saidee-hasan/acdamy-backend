import mongoose, { Document, Schema } from 'mongoose';

export interface IVideo extends Document {
  title: string;
  description: string;
  module: mongoose.Types.ObjectId;
  videoUrl: string;
  thumbnail: string;
  duration: number;
  order: number;
  isLocked: boolean;
  unlockDate: Date;
  earlyAccessCost: number;
  diamondReward: number;
  watchedBy: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const videoSchema = new Schema<IVideo>({
  title: {
    type: String,
    required: [true, 'Video title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Video description is required']
  },
  module: {
    type: Schema.Types.ObjectId,
    ref: 'Module',
    required: true
  },
  videoUrl: {
    type: String,
    required: [true, 'Video URL is required']
  },
  thumbnail: {
    type: String,
    default: ''
  },
  duration: {
    type: Number, // in seconds
    default: 0
  },
  order: {
    type: Number,
    required: true,
    min: 1
  },
  isLocked: {
    type: Boolean,
    default: true
  },
  unlockDate: {
    type: Date,
    required: true
  },
  earlyAccessCost: {
    type: Number,
    default: 10
  },
  diamondReward: {
    type: Number,
    default: 5
  },
  watchedBy: [{
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User'
    },
    watchedAt: Date,
    diamondsEarned: Number
  }]
}, {
  timestamps: true
});

export default mongoose.model<IVideo>('Video', videoSchema);