import mongoose, { Schema, Document } from 'mongoose';

export interface IBook extends Document {
  isbn: string;
  title: string;
  author: string;
  publisher: string;
  publishedYear: number;
  category: string;
  subcategory?: string;
  language: string;
  pages: number;
  edition?: string;
  description?: string;
  location: {
    section: string;
    shelf: string;
    position: string;
  };
  status: 'available' | 'borrowed' | 'reserved' | 'maintenance' | 'lost';
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  acquisitionDate: Date;
  price?: number;
  copies: {
    total: number;
    available: number;
    borrowed: number;
    reserved: number;
  };
  tags: string[];
  attachments?: {
    coverImage?: string;
    pdf?: string;
    additionalImages?: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}

const BookSchema: Schema = new Schema({
  isbn: { 
    type: String, 
    required: true, 
    unique: true,
    index: true,
    validate: {
      validator: function(v: string) {
        // Basic ISBN validation (10 or 13 digits with optional hyphens)
        return /^(?:ISBN(?:-1[03])?:? )?(?=[0-9X]{10}$|(?=(?:[0-9]+[- ]){3})[- 0-9X]{13}$|97[89][0-9]{10}$|(?=(?:[0-9]+[- ]){4})[- 0-9]{17}$)(?:97[89][- ]?)?[0-9]{1,5}[- ]?[0-9]+[- ]?[0-9]+[- ]?[0-9X]$/.test(v);
      },
      message: 'Invalid ISBN format'
    }
  },
  title: { type: String, required: true, index: true },
  author: { type: String, required: true, index: true },
  publisher: { type: String, required: true },
  publishedYear: { 
    type: Number, 
    required: true,
    min: 1000,
    max: new Date().getFullYear()
  },
  category: { type: String, required: true, index: true },
  subcategory: { type: String },
  language: { type: String, required: true, default: 'English' },
  pages: { type: Number, required: true, min: 1 },
  edition: { type: String },
  description: { type: String },
  location: {
    section: { type: String, required: true },
    shelf: { type: String, required: true },
    position: { type: String, required: true }
  },
  status: { 
    type: String, 
    enum: ['available', 'borrowed', 'reserved', 'maintenance', 'lost'], 
    default: 'available',
    index: true
  },
  condition: { 
    type: String, 
    enum: ['excellent', 'good', 'fair', 'poor'], 
    default: 'good' 
  },
  acquisitionDate: { type: Date, default: Date.now },
  price: { type: Number, min: 0 },
  copies: {
    total: { type: Number, required: true, min: 1 },
    available: { type: Number, required: true, min: 0 },
    borrowed: { type: Number, default: 0, min: 0 },
    reserved: { type: Number, default: 0, min: 0 }
  },
  tags: [{ type: String, index: true }],
  attachments: {
    coverImage: { type: String }, // URL to cover image
    pdf: { type: String }, // URL to PDF file
    additionalImages: [{ type: String }] // Array of additional image URLs
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Compound indexes for better query performance
BookSchema.index({ category: 1, status: 1, title: 1 });
BookSchema.index({ author: 1, title: 1 });
BookSchema.index({ 'copies.available': 1, status: 1 });

// Text index for full-text search
BookSchema.index({ 
  title: 'text', 
  author: 'text', 
  description: 'text', 
  tags: 'text' 
});

// Middleware to update the updatedAt field
BookSchema.pre('save', function(this: IBook, next) {
  this.updatedAt = new Date();
  next();
});

// Validation to ensure copy counts are consistent
BookSchema.pre('save', function(this: IBook, next) {
  const totalCopies = this.copies.available + this.copies.borrowed + this.copies.reserved;
  if (totalCopies > this.copies.total) {
    return next(new Error('Total available, borrowed, and reserved copies cannot exceed total copies'));
  }
  next();
});

// Method to check if book is available for borrowing
BookSchema.methods.isAvailable = function(): boolean {
  return this.status === 'available' && this.copies.available > 0;
};

// Method to update availability when borrowed
BookSchema.methods.borrow = function(): void {
  if (this.copies.available > 0) {
    this.copies.available--;
    this.copies.borrowed++;
    if (this.copies.available === 0) {
      this.status = 'borrowed';
    }
  }
};

// Method to update availability when returned
BookSchema.methods.return = function(): void {
  if (this.copies.borrowed > 0) {
    this.copies.borrowed--;
    this.copies.available++;
    if (this.status === 'borrowed' && this.copies.available > 0) {
      this.status = 'available';
    }
  }
};

export default mongoose.model<IBook>('Book', BookSchema);