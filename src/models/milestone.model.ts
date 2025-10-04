import mongoose, { Document, Schema } from 'mongoose';

export interface IMilestone extends Document {
  title: string;
  description: string;
  course: mongoose.Types.ObjectId;
  order: number;
  modules: mongoose.Types.ObjectId[];
  isLocked: boolean;
  unlockDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const milestoneSchema = new Schema<IMilestone>({
  title: {
    type: String,
    required: [true, 'Milestone title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Milestone description is required']
  },
  course: {
    type: Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  order: {
    type: Number,
    required: true,
    min: 1
  },
  modules: [{
    type: Schema.Types.ObjectId,
    ref: 'Module'
  }],
  isLocked: {
    type: Boolean,
    default: true
  },
  unlockDate: {
    type: Date
  }
}, {
  timestamps: true
});

export default mongoose.model<IMilestone>('Milestone', milestoneSchema);