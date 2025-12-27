import mongoose, { Schema, Document } from 'mongoose';

export interface INews extends Document {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image?: string | null;
  publishedAt: Date;
}

const NewsSchema: Schema = new Schema({
  title: { type: String, required: true },
  excerpt: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, required: true },
  image: { type: String, default: null },
  publishedAt: { type: Date, default: Date.now },
});

export default mongoose.model<INews>('News', NewsSchema);
