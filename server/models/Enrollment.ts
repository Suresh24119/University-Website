import mongoose, { Schema, Document } from 'mongoose';

export interface IEnrollment extends Document {
  student: mongoose.Types.ObjectId;
  studentName: string;
  studentEmail: string;
  course: mongoose.Types.ObjectId;
  courseCode: string;
  courseName: string;
  semester: string;
  year: number;
  status: 'enrolled' | 'dropped' | 'completed';
  grade?: string;
  attendance: number;
  enrolledAt: Date;
  completedAt?: Date;
}

const EnrollmentSchema: Schema = new Schema({
  student: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  studentName: { type: String, required: true },
  studentEmail: { type: String, required: true },
  course: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
  courseCode: { type: String, required: true },
  courseName: { type: String, required: true },
  semester: { type: String, required: true },
  year: { type: Number, required: true },
  status: { type: String, enum: ['enrolled', 'dropped', 'completed'], default: 'enrolled' },
  grade: { type: String },
  attendance: { type: Number, default: 0, min: 0, max: 100 },
  enrolledAt: { type: Date, default: Date.now },
  completedAt: { type: Date }
});

// Compound index to prevent duplicate enrollments
EnrollmentSchema.index({ student: 1, course: 1 }, { unique: true });

export default mongoose.model<IEnrollment>('Enrollment', EnrollmentSchema);
