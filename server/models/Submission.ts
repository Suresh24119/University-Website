import mongoose, { Schema, Document } from 'mongoose';

export interface ISubmission extends Document {
  assignment: mongoose.Types.ObjectId;
  student: mongoose.Types.ObjectId;
  studentName: string;
  studentEmail: string;
  content: string;
  attachments: string[];
  submittedAt: Date;
  grade?: number;
  feedback?: string;
  status: 'submitted' | 'graded' | 'late';
  gradedBy?: mongoose.Types.ObjectId;
  gradedAt?: Date;
}

const SubmissionSchema: Schema = new Schema({
  assignment: { type: Schema.Types.ObjectId, ref: 'Assignment', required: true },
  student: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  studentName: { type: String, required: true },
  studentEmail: { type: String, required: true },
  content: { type: String, required: true },
  attachments: [{ type: String }],
  submittedAt: { type: Date, default: Date.now },
  grade: { type: Number, min: 0 },
  feedback: { type: String },
  status: { type: String, enum: ['submitted', 'graded', 'late'], default: 'submitted' },
  gradedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  gradedAt: { type: Date }
});

// Compound index to prevent duplicate submissions
SubmissionSchema.index({ assignment: 1, student: 1 }, { unique: true });

export default mongoose.model<ISubmission>('Submission', SubmissionSchema);
