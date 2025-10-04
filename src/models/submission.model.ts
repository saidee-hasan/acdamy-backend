import mongoose, { Document, Schema } from 'mongoose';

export interface ISubmission extends Document {
  student: mongoose.Types.ObjectId;
  assignment: mongoose.Types.ObjectId;
  answer: string;
  submittedAt: Date;
  marks?: number;
  gradedAt?: Date;
  feedback?: string;
  isLate: boolean;
  lateDays: number;
  attempt: number;
  usedDiamonds: boolean;
  status: 'submitted' | 'graded' | 'resubmitted';
  createdAt: Date;
  updatedAt: Date;
}

const submissionSchema = new Schema<ISubmission>({
  student: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  assignment: {
    type: Schema.Types.ObjectId,
    ref: 'Assignment',
    required: true
  },
  answer: {
    type: String,
    required: [true, 'Answer is required']
  },
  submittedAt: {
    type: Date,
    default: Date.now
  },
  marks: {
    type: Number,
    min: 0
  },
  gradedAt: {
    type: Date
  },
  feedback: {
    type: String
  },
  isLate: {
    type: Boolean,
    default: false
  },
  lateDays: {
    type: Number,
    default: 0
  },
  attempt: {
    type: Number,
    default: 1
  },
  usedDiamonds: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['submitted', 'graded', 'resubmitted'],
    default: 'submitted'
  }
}, {
  timestamps: true
});

export default mongoose.model<ISubmission>('Submission', submissionSchema);