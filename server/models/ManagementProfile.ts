import mongoose, { Schema, Document } from 'mongoose';

export interface IManagementProfile extends Document {
  full_name: string;
  title?: string;
  department?: string;
  bio?: string;
  email?: string;
  phone?: string;
  profile_image_url?: string;
  social?: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
    website?: string;
  };
  sort_order: number;
  visible: boolean;
  createdAt: Date;
  updatedAt: Date;
  toggleVisibility(): void;
}

const ManagementProfileSchema: Schema = new Schema({
  full_name: { 
    type: String, 
    required: true,
    trim: true,
    maxlength: 100
  },
  title: { 
    type: String,
    trim: true,
    maxlength: 100
  },
  department: { 
    type: String,
    trim: true,
    index: true
  },
  bio: { 
    type: String,
    maxlength: 2000
  },
  email: { 
    type: String,
    trim: true,
    lowercase: true,
    validate: {
      validator: function(v: string) {
        return !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      },
      message: 'Invalid email format'
    }
  },
  phone: { 
    type: String,
    trim: true,
    validate: {
      validator: function(v: string) {
        return !v || /^[\d\s\-\+\(\)]+$/.test(v);
      },
      message: 'Invalid phone format'
    }
  },
  profile_image_url: { 
    type: String 
  },
  social: {
    linkedin: { type: String, trim: true },
    twitter: { type: String, trim: true },
    facebook: { type: String, trim: true },
    website: { type: String, trim: true }
  },
  sort_order: { 
    type: Number, 
    default: 0,
    index: true
  },
  visible: { 
    type: Boolean, 
    default: true,
    index: true
  }
}, { 
  timestamps: true 
});

// Compound indexes for common queries
ManagementProfileSchema.index({ visible: 1, sort_order: 1 });
ManagementProfileSchema.index({ department: 1, sort_order: 1 });

// Full-text search index
ManagementProfileSchema.index({ 
  full_name: 'text', 
  title: 'text',
  department: 'text',
  bio: 'text'
});

// Method to toggle visibility
ManagementProfileSchema.methods.toggleVisibility = function(): void {
  this.visible = !this.visible;
};

export default mongoose.model<IManagementProfile>('ManagementProfile', ManagementProfileSchema);
