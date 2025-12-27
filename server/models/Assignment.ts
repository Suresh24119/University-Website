import mongoose, { Schema, Document } from 'mongoose';

export interface IAssignment extends Document {
  course: mongoose.Types.ObjectId;
  courseCode: string;
  courseName: string;
  title: string;
  description: string;
  dueDate: Date;
  totalPoints: number;
  attachments: string[];
  status: 'draft' | 'published' | 'closed';
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const AssignmentSchema: Schema = new Schema({
  course: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
  courseCode: { type: String, required: true },
  courseName: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  dueDate: { type: Date, required: true },
  totalPoints: { type: Number, required: true, default: 100 },
  attachments: [{ type: String }],
  status: { type: String, enum: ['draft', 'published', 'closed'], default: 'draft' },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, {
  timestamps: true
});

export default mongoose.model<IAssignment>('Assignment', AssignmentSchema);
