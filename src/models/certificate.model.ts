import mongoose, { Document, Schema } from 'mongoose';

export interface ICertificate extends Document {
  student: mongoose.Types.ObjectId;
  course: mongoose.Types.ObjectId;
  enrollment: mongoose.Types.ObjectId;
  type: 'completion' | 'participation';
  certificateUrl: string;
  issuedAt: Date;
  overallMarks: number;
  assignmentMarks: number;
  criteria: {
    courseCompleted: boolean;
    minMarksAchieved: boolean;
    assignmentScore: number;
  };
  createdAt: Date;
}

const certificateSchema = new Schema<ICertificate>({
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
  enrollment: {
    type: Schema.Types.ObjectId,
    ref: 'Enrollment',
    required: true
  },
  type: {
    type: String,
    enum: ['completion', 'participation'],
    required: true
  },
  certificateUrl: {
    type: String,
    required: true
  },
  issuedAt: {
    type: Date,
    default: Date.now
  },
  overallMarks: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  assignmentMarks: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  criteria: {
    courseCompleted: {
      type: Boolean,
      required: true
    },
    minMarksAchieved: {
      type: Boolean,
      required: true
    },
    assignmentScore: {
      type: Number,
      required: true
    }
  }
}, {
  timestamps: true
});

export default mongoose.model<ICertificate>('Certificate', certificateSchema);