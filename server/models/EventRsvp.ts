import mongoose, { Schema, Document } from 'mongoose';

export interface IEventRsvp extends Document {
  event_id: mongoose.Types.ObjectId;
  user_id?: mongoose.Types.ObjectId;
  external_email?: string;
  status: 'registered' | 'cancelled' | 'attended';
  createdAt: Date;
  updatedAt: Date;
  isActive(): boolean;
  cancel(): void;
  markAttended(): void;
}

const EventRsvpSchema: Schema = new Schema({
  event_id: { 
    type: Schema.Types.ObjectId, 
    ref: 'Event', 
    required: true, 
    index: true 
  },
  user_id: { 
    type: Schema.Types.ObjectId, 
    ref: 'User',
    index: true
  },
  external_email: { 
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
  status: { 
    type: String, 
    enum: ['registered', 'cancelled', 'attended'], 
    default: 'registered',
    index: true
  }
}, { 
  timestamps: true 
});

// Compound indexes for common queries
EventRsvpSchema.index({ event_id: 1, status: 1 });
EventRsvpSchema.index({ event_id: 1, user_id: 1 }, { unique: true, sparse: true });
EventRsvpSchema.index({ event_id: 1, external_email: 1 }, { unique: true, sparse: true });
EventRsvpSchema.index({ user_id: 1, status: 1 });

// Validation: must have either user_id or external_email
EventRsvpSchema.pre('save', function(this: IEventRsvp, next) {
  if (!this.user_id && !this.external_email) {
    return next(new Error('Either user_id or external_email must be provided'));
  }
  if (this.user_id && this.external_email) {
    return next(new Error('Cannot have both user_id and external_email'));
  }
  next();
});

// Method to check if RSVP is active
EventRsvpSchema.methods.isActive = function(): boolean {
  return this.status === 'registered';
};

// Method to cancel RSVP
EventRsvpSchema.methods.cancel = function(): void {
  this.status = 'cancelled';
};

// Method to mark as attended
EventRsvpSchema.methods.markAttended = function(): void {
  this.status = 'attended';
};

export default mongoose.model<IEventRsvp>('EventRsvp', EventRsvpSchema);
