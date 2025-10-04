import mongoose, { Document, Schema } from 'mongoose';

export interface IModule extends Document {
  title: string;
  description: string;
  milestone: mongoose.Types.ObjectId;
  order: number;
  videos: mongoose.Types.ObjectId[];
  assignments: mongoose.Types.ObjectId[];
  diamondReward: number;
  createdAt: Date;
  updatedAt: Date;
}

const moduleSchema = new Schema<IModule>({
  title: {
    type: String,
    required: [true, 'Module title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Module description is required']
  },
  milestone: {
    type: Schema.Types.ObjectId,
    ref: 'Milestone',
    required: true
  },
  order: {
    type: Number,
    required: true,
    min: 1
  },
  videos: [{
    type: Schema.Types.ObjectId,
    ref: 'Video'
  }],
  assignments: [{
    type: Schema.Types.ObjectId,
    ref: 'Assignment'
  }],
  diamondReward: {
    type: Number,
    default: 5
  }
}, {
  timestamps: true
});

export default mongoose.model<IModule>('Module', moduleSchema);