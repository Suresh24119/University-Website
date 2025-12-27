import mongoose, { Schema, Document } from 'mongoose';

export interface IDepartment extends Document {
  name: string;
  description: string;
  coursesCount: number;
  icon: string;
}

const DepartmentSchema: Schema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  coursesCount: { type: Number, required: true },
  icon: { type: String, required: true },
});

export default mongoose.model<IDepartment>('Department', DepartmentSchema);
