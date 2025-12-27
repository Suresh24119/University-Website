import mongoose, { Schema, Document } from 'mongoose';

export interface IFaculty extends Document {
  name: string;
  designation: string;
  department: string;
  qualification: string;
  email: string;
  image?: string | null;
}

const FacultySchema: Schema = new Schema({
  name: { type: String, required: true },
  designation: { type: String, required: true },
  department: { type: String, required: true },
  qualification: { type: String, required: true },
  email: { type: String, required: true },
  image: { type: String, default: null },
});

export default mongoose.model<IFaculty>('Faculty', FacultySchema);
