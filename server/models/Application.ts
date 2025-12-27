import mongoose, { Schema, Document } from 'mongoose';

export interface IApplication extends Document {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  programType: string;
  programName: string;
  startTerm: string;
  highSchool: string;
  graduationYear: string;
  gpa: string;
  hasUndergrad: string;
  undergradInstitution?: string;
  undergradDegree?: string;
  undergradGPA?: string;
  statementOfPurpose: string;
  achievements?: string;
  status: string;
  createdAt: Date;
}

const ApplicationSchema: Schema = new Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  dateOfBirth: { type: String, required: true },
  gender: { type: String, required: true },
  nationality: { type: String, required: true },
  programType: { type: String, required: true },
  programName: { type: String, required: true },
  startTerm: { type: String, required: true },
  highSchool: { type: String, required: true },
  graduationYear: { type: String, required: true },
  gpa: { type: String, required: true },
  hasUndergrad: { type: String, required: true },
  undergradInstitution: { type: String },
  undergradDegree: { type: String },
  undergradGPA: { type: String },
  statementOfPurpose: { type: String, required: true },
  achievements: { type: String },
  status: { type: String, default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<IApplication>('Application', ApplicationSchema);
