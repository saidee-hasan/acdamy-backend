import mongoose, { Document, Schema } from 'mongoose';

export interface IProgress extends Document {
  student: mongoose.Types.ObjectId;
  course: mongoose.Types.ObjectId;
  milestone: mongoose.Types.ObjectId;
  module: mongoose.Types.ObjectId;
  video?: mongoose.Types.ObjectId;
  assignment?: mongoose.Types.ObjectId;
  videoWatched: boolean;
  assignmentCompleted: boolean;
  assignmentMarks?: number;
  completedAt?: Date;
  diamondsEarned: number;
  createdAt: Date;
  updatedAt: Date;
}

const progressSchema = new Schema<IProgress>({
  student: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  course: {
    type: Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  milestone: {
    type: Schema.Types.ObjectId,
    ref: 'Milestone',
    required: true
  },
  module: {
    type: Schema.Types.ObjectId,
    ref: 'Module',
    required: true
  },
  video: {
    type: Schema.Types.ObjectId,
    ref: 'Video'
  },
  assignment: {
    type: Schema.Types.ObjectId,
    ref: 'Assignment'
  },
  videoWatched: {
    type: Boolean,
    default: false
  },
  assignmentCompleted: {
    type: Boolean,
    default: false
  },
  assignmentMarks: {
    type: Number,
    min: 0
  },
  completedAt: {
    type: Date
  },
  diamondsEarned: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Prevent duplicate progress entries
progressSchema.index({ 
  student: 1, 
  course: 1, 
  module: 1, 
  video: 1 
}, { 
  unique: true,
  partialFilterExpression: { video: { $exists: true } }
});

export default mongoose.model<IProgress>('Progress', progressSchema);