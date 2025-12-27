import mongoose, { Schema, Document } from 'mongoose';

export interface INews extends Document {
  title: string;
  slug: string;
  summary?: string;
  content: string;
  status: 'draft' | 'scheduled' | 'published' | 'archived';
  published_at?: Date;
  scheduled_for?: Date;
  author_id?: mongoose.Types.ObjectId;
  cover_image_url?: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  canPublish(): boolean;
  publish(): void;
}

const NewsSchema: Schema = new Schema({
  title: { 
    type: String, 
    required: true, 
    trim: true,
    maxlength: 200
  },
  slug: { 
    type: String, 
    required: true, 
    trim: true, 
    unique: true, 
    index: true,
    lowercase: true,
    validate: {
      validator: function(v: string) {
        return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v);
      },
      message: 'Slug must be lowercase alphanumeric with hyphens only'
    }
  },
  summary: { 
    type: String,
    maxlength: 500
  },
  content: { 
    type: String, 
    required: true 
  },
  status: { 
    type: String, 
    enum: ['draft', 'scheduled', 'published', 'archived'], 
    default: 'draft',
    index: true
  },
  published_at: { 
    type: Date,
    index: true
  },
  scheduled_for: { 
    type: Date,
    index: true
  },
  author_id: { 
    type: Schema.Types.ObjectId, 
    ref: 'User'
  },
  cover_image_url: { 
    type: String 
  },
  tags: [{ 
    type: String, 
    trim: true,
    lowercase: true
  }]
}, { 
  timestamps: true 
});

// Compound indexes for common queries
NewsSchema.index({ status: 1, published_at: -1 });
NewsSchema.index({ status: 1, scheduled_for: 1 });
NewsSchema.index({ author_id: 1, status: 1 });

// Full-text search index
NewsSchema.index({ 
  title: 'text', 
  content: 'text', 
  summary: 'text',
  tags: 'text'
});

// Auto-generate slug from title if not provided
NewsSchema.pre('save', function(this: INews, next) {
  if (!this.slug && this.title) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  next();
});

// Validation: scheduled_for must be in the future for scheduled status
NewsSchema.pre('save', function(this: INews, next) {
  if (this.status === 'scheduled' && this.scheduled_for) {
    if (this.scheduled_for <= new Date()) {
      return next(new Error('scheduled_for must be in the future'));
    }
  }
  next();
});

// Method to check if news can be published
NewsSchema.methods.canPublish = function(): boolean {
  return this.status === 'draft' || this.status === 'scheduled';
};

// Method to publish news
NewsSchema.methods.publish = function(): void {
  this.status = 'published';
  this.published_at = new Date();
};

export default mongoose.model<INews>('News', NewsSchema);
