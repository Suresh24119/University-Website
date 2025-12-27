import mongoose, { Schema, Document } from 'mongoose';

export interface ICourse extends Document {
  code: string;
  name: string;
  description: string;
  department: string;
  credits: number;
  semester: string;
  year: number;
  instructor: mongoose.Types.ObjectId;
  instructorName: string;
  schedule: {
    day: string;
    startTime: string;
    endTime: string;
    room: string;
  }[];
  capacity: number;
  enrolled: number;
  prerequisites: string[];
  syllabus?: string;
  status: 'active' | 'inactive' | 'completed';
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema: Schema = new Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  department: { type: String, required: true },
  credits: { type: Number, required: true, min: 1, max: 6 },
  semester: { type: String, enum: ['Fall', 'Spring', 'Summer'], required: true },
  year: { type: Number, required: true },
  instructor: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  instructorName: { type: String, required: true },
  schedule: [{
    day: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    room: { type: String, required: true }
  }],
  capacity: { type: Number, required: true, default: 30 },
  enrolled: { type: Number, default: 0 },
  prerequisites: [{ type: String }],
  syllabus: { type: String },
  status: { type: String, enum: ['active', 'inactive', 'completed'], default: 'active' },
}, {
  timestamps: true
});

export default mongoose.model<ICourse>('Course', CourseSchema);
