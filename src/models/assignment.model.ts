import mongoose, { Document, Schema } from 'mongoose';

export interface IAssignment extends Document {
  title: string;
  description: string;
  module: mongoose.Types.ObjectId;
  dueDate: Date;
  maxMarks: number;
  instructions: string;
  submissions: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const assignmentSchema = new Schema<IAssignment>({
  title: {
    type: String,
    required: [true, 'Assignment title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Assignment description is required']
  },
  module: {
    type: Schema.Types.ObjectId,
    ref: 'Module',
    required: true
  },
  dueDate: {
    type: Date,
    required: [true, 'Due date is required']
  },
  maxMarks: {
    type: Number,
    default: 100
  },
  instructions: {
    type: String,
    required: [true, 'Instructions are required']
  },
  submissions: [{
    type: Schema.Types.ObjectId,
    ref: 'Submission'
  }]
}, {
  timestamps: true
});

export default mongoose.model<IAssignment>('Assignment', assignmentSchema);