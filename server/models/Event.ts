import mongoose, { Schema, Document } from 'mongoose';

export interface IEvent extends Document {
  title: string;
  slug: string;
  description?: string;
  location?: string;
  is_online: boolean;
  start_time: Date;
  end_time?: Date;
  recurring_rule?: string;
  capacity?: number;
  rsvp_enabled: boolean;
  assets: Array<{
    type: 'image' | 'video' | 'document';
    url: string;
    name?: string;
  }>;
  status: 'draft' | 'published' | 'cancelled';
  organizer_id?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
  isUpcoming(): boolean;
  isPast(): boolean;
  hasCapacity(currentRsvps: number): boolean;
}

const EventSchema: Schema = new Schema({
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
  description: { 
    type: String 
  },
  location: { 
    type: String,
    trim: true
  },
  is_online: { 
    type: Boolean, 
    default: false 
  },
  start_time: { 
    type: Date, 
    required: true, 
    index: true 
  },
  end_time: { 
    type: Date,
    validate: {
      validator: function(this: IEvent, v: Date) {
        return !v || v > this.start_time;
      },
      message: 'end_time must be after start_time'
    }
  },
  recurring_rule: { 
    type: String,
    validate: {
      validator: function(v: string) {
        // Basic iCal RRULE validation
        return !v || v.startsWith('RRULE:');
      },
      message: 'recurring_rule must be a valid iCal RRULE string'
    }
  },
  capacity: { 
    type: Number,
    min: 0,
    validate: {
      validator: Number.isInteger,
      message: 'capacity must be an integer'
    }
  },
  rsvp_enabled: { 
    type: Boolean, 
    default: true 
  },
  assets: [{
    type: { 
      type: String, 
      enum: ['image', 'video', 'document'],
      required: true
    },
    url: { 
      type: String, 
      required: true 
    },
    name: String
  }],
  status: { 
    type: String, 
    enum: ['draft', 'published', 'cancelled'], 
    default: 'draft',
    index: true
  },
  organizer_id: { 
    type: Schema.Types.ObjectId, 
    ref: 'User'
  }
}, { 
  timestamps: true 
});

// Compound indexes for common queries
EventSchema.index({ status: 1, start_time: 1 });
EventSchema.index({ status: 1, start_time: -1 });
EventSchema.index({ organizer_id: 1, start_time: -1 });
EventSchema.index({ is_online: 1, status: 1, start_time: 1 });

// Full-text search index
EventSchema.index({ 
  title: 'text', 
  description: 'text',
  location: 'text'
});

// Auto-generate slug from title if not provided
EventSchema.pre('save', function(this: IEvent, next) {
  if (!this.slug && this.title) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  next();
});

// Method to check if event is upcoming
EventSchema.methods.isUpcoming = function(): boolean {
  return this.start_time > new Date() && this.status === 'published';
};

// Method to check if event is past
EventSchema.methods.isPast = function(): boolean {
  const endTime = this.end_time || this.start_time;
  return endTime < new Date();
};

// Method to check if event has capacity
EventSchema.methods.hasCapacity = function(currentRsvps: number): boolean {
  return !this.capacity || currentRsvps < this.capacity;
};

export default mongoose.model<IEvent>('Event', EventSchema);
