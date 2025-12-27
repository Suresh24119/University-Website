import mongoose, { Schema, Document } from 'mongoose';

export interface ILibraryDigitalResource extends Document {
  title: string;
  type: 'ebook' | 'journal' | 'database' | 'video' | 'audio' | 'course' | 'archive' | 'research-database';
  category: string;
  description: string;
  url: string;
  accessType: 'free' | 'licensed' | 'subscription';
  licenseInfo?: {
    provider: string;
    expiryDate?: Date;
    maxUsers?: number;
    currentUsers: number;
  };
  accessPermissions: string[];
  downloadCount: number;
  viewCount: number;
  featured: boolean;
  tags: string[];
  attachments?: {
    thumbnail?: string;
    preview?: string;
    documents?: string[];
    // Video-specific attachments
    videoFiles?: Array<{
      quality: string; // e.g., "1080p", "720p", "480p"
      url: string;
      fileSize: number;
      format: string;
    }>;
    subtitles?: Array<{
      language: string;
      url: string;
      label: string; // e.g., "English", "Spanish", "French"
    }>;
    transcript?: string; // URL to transcript file
    slides?: string; // URL to presentation slides
  };
  metadata?: {
    author?: string;
    publisher?: string;
    publishedDate?: Date;
    isbn?: string;
    doi?: string;
    duration?: number; // for videos/audio in minutes
    fileSize?: number; // in bytes
    language?: string;
    // Video-specific metadata
    videoMetadata?: {
      resolution?: string; // e.g., "1920x1080", "1280x720"
      format?: string; // e.g., "mp4", "webm", "avi"
      codec?: string; // e.g., "H.264", "VP9"
      bitrate?: number; // in kbps
      fps?: number; // frames per second
      hasSubtitles?: boolean;
      hasTranscript?: boolean;
      chapters?: Array<{
        title: string;
        startTime: number; // in seconds
        endTime: number; // in seconds
        description?: string;
      }>;
    };
  };
  createdAt: Date;
  updatedAt: Date;
  isAccessible(): boolean;
  canUserAccess(userRole: string): boolean;
  incrementUsage(type: 'view' | 'download'): void;
}

const LibraryDigitalResourceSchema: Schema = new Schema({
  title: { 
    type: String, 
    required: true,
    index: true
  },
  type: { 
    type: String, 
    enum: ['ebook', 'journal', 'database', 'video', 'audio', 'course', 'archive', 'research-database'], 
    required: true,
    index: true
  },
  category: { 
    type: String, 
    required: true,
    index: true
  },
  description: { 
    type: String, 
    required: true 
  },
  url: { 
    type: String, 
    required: true,
    validate: {
      validator: function(v: string) {
        return /^https?:\/\/.+/.test(v);
      },
      message: 'Invalid URL format'
    }
  },
  accessType: { 
    type: String, 
    enum: ['free', 'licensed', 'subscription'], 
    required: true,
    index: true
  },
  licenseInfo: {
    provider: { 
      type: String, 
      required: function() { 
        return this.accessType === 'licensed' || this.accessType === 'subscription'; 
      }
    },
    expiryDate: { 
      type: Date,
      index: true
    },
    maxUsers: { 
      type: Number, 
      min: 1 
    },
    currentUsers: { 
      type: Number, 
      default: 0, 
      min: 0 
    }
  },
  accessPermissions: [{ 
    type: String, 
    enum: ['student', 'faculty', 'staff', 'admin'],
    default: ['student', 'faculty', 'staff']
  }],
  downloadCount: { 
    type: Number, 
    default: 0, 
    min: 0 
  },
  viewCount: { 
    type: Number, 
    default: 0, 
    min: 0 
  },
  featured: { 
    type: Boolean, 
    default: false,
    index: true
  },
  tags: [{ 
    type: String,
    index: true
  }],
  attachments: {
    thumbnail: { type: String }, // URL to thumbnail image
    preview: { type: String }, // URL to preview file
    documents: [{ type: String }], // Array of document URLs
    // Video-specific attachments
    videoFiles: [{
      quality: { type: String }, // e.g., "1080p", "720p", "480p"
      url: { type: String },
      fileSize: { type: Number },
      format: { type: String }
    }],
    subtitles: [{
      language: { type: String },
      url: { type: String },
      label: { type: String }
    }],
    transcript: { type: String }, // URL to transcript file
    slides: { type: String } // URL to presentation slides
  },
  metadata: {
    author: { type: String },
    publisher: { type: String },
    publishedDate: { type: Date },
    isbn: { type: String },
    doi: { type: String },
    duration: { type: Number, min: 0 }, // in minutes
    fileSize: { type: Number, min: 0 }, // in bytes
    language: { type: String, default: 'English' },
    // Video-specific metadata
    videoMetadata: {
      resolution: { type: String }, // e.g., "1920x1080"
      format: { type: String }, // e.g., "mp4", "webm"
      codec: { type: String }, // e.g., "H.264", "VP9"
      bitrate: { type: Number }, // in kbps
      fps: { type: Number }, // frames per second
      hasSubtitles: { type: Boolean, default: false },
      hasTranscript: { type: Boolean, default: false },
      chapters: [{
        title: { type: String, required: true },
        startTime: { type: Number, required: true }, // in seconds
        endTime: { type: Number, required: true }, // in seconds
        description: { type: String }
      }]
    }
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Compound indexes for better query performance
LibraryDigitalResourceSchema.index({ type: 1, category: 1, featured: 1 });
LibraryDigitalResourceSchema.index({ accessType: 1, 'licenseInfo.expiryDate': 1 });
LibraryDigitalResourceSchema.index({ featured: 1, viewCount: -1 });

// Text index for full-text search
LibraryDigitalResourceSchema.index({ 
  title: 'text', 
  description: 'text', 
  tags: 'text',
  category: 'text'
});

// Middleware to update the updatedAt field
LibraryDigitalResourceSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Middleware to validate license constraints
LibraryDigitalResourceSchema.pre('save', function(next) {
  const licenseInfo = this.licenseInfo as any;
  if (licenseInfo && licenseInfo.maxUsers && licenseInfo.currentUsers > licenseInfo.maxUsers) {
    return next(new Error('Current users cannot exceed maximum allowed users'));
  }
  next();
});

// Method to check if resource is accessible
LibraryDigitalResourceSchema.methods.isAccessible = function(): boolean {
  // Check if license has expired
  if (this.licenseInfo && this.licenseInfo.expiryDate && new Date() > this.licenseInfo.expiryDate) {
    return false;
  }
  
  // Check if user limit is reached
  if (this.licenseInfo && this.licenseInfo.maxUsers && this.licenseInfo.currentUsers >= this.licenseInfo.maxUsers) {
    return false;
  }
  
  return true;
};

// Method to check if user can access resource
LibraryDigitalResourceSchema.methods.canUserAccess = function(userRole: string): boolean {
  if (!this.isAccessible()) {
    return false;
  }
  
  return this.accessPermissions.includes(userRole);
};

// Method to increment usage statistics
LibraryDigitalResourceSchema.methods.incrementUsage = function(type: 'view' | 'download'): void {
  if (type === 'view') {
    this.viewCount++;
  } else if (type === 'download') {
    this.downloadCount++;
  }
};

// Method to add user to current users (for licensed resources)
LibraryDigitalResourceSchema.methods.addUser = function(): boolean {
  if (this.licenseInfo && this.licenseInfo.maxUsers) {
    if (this.licenseInfo.currentUsers < this.licenseInfo.maxUsers) {
      this.licenseInfo.currentUsers++;
      return true;
    }
    return false;
  }
  return true; // No user limit
};

// Method to remove user from current users
LibraryDigitalResourceSchema.methods.removeUser = function(): void {
  if (this.licenseInfo && this.licenseInfo.currentUsers > 0) {
    this.licenseInfo.currentUsers--;
  }
};

// Static method to find expired licenses
LibraryDigitalResourceSchema.statics.findExpiredLicenses = function() {
  return this.find({
    'licenseInfo.expiryDate': { $lt: new Date() },
    accessType: { $in: ['licensed', 'subscription'] }
  });
};

// Static method to find licenses expiring soon
LibraryDigitalResourceSchema.statics.findLicensesExpiringSoon = function(days: number = 30) {
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + days);
  
  return this.find({
    'licenseInfo.expiryDate': { 
      $gte: new Date(),
      $lte: futureDate 
    },
    accessType: { $in: ['licensed', 'subscription'] }
  });
};

// Static method to find popular resources
LibraryDigitalResourceSchema.statics.findPopular = function(limit: number = 10) {
  return this.find({})
    .sort({ viewCount: -1, downloadCount: -1 })
    .limit(limit);
};

export default mongoose.model<ILibraryDigitalResource>('LibraryDigitalResource', LibraryDigitalResourceSchema);