import mongoose, { Schema, Document } from 'mongoose';

export interface ILibraryUserProfile extends Document {
  userId: mongoose.Types.ObjectId;
  membershipType: 'student' | 'faculty' | 'staff' | 'alumni';
  membershipNumber: string;
  borrowingLimits: {
    maxBooks: number;
    maxRenewals: number;
    loanPeriodDays: number;
  };
  currentBorrowings: number;
  totalFines: number;
  accountStatus: 'active' | 'suspended' | 'blocked';
  suspensionReason?: string;
  suspensionEndDate?: Date;
  joinDate: Date;
  lastActivity: Date;
  preferences: {
    notifications: boolean;
    reminderDays: number;
  };
  canBorrow(): boolean;
  hasOutstandingFines(): boolean;
  updateActivity(): void;
}

const LibraryUserProfileSchema: Schema = new Schema({
  userId: { 
    type: Schema.Types.ObjectId, 
    ref: 'User', 
    required: true,
    unique: true,
    index: true
  },
  membershipType: { 
    type: String, 
    enum: ['student', 'faculty', 'staff', 'alumni'], 
    required: true,
    index: true
  },
  membershipNumber: { 
    type: String, 
    required: true, 
    unique: true,
    index: true
  },
  borrowingLimits: {
    maxBooks: { 
      type: Number, 
      required: true, 
      min: 1,
      default: function() {
        // Default limits based on membership type
        switch (this.membershipType) {
          case 'student': return 5;
          case 'faculty': return 15;
          case 'staff': return 10;
          case 'alumni': return 3;
          default: return 5;
        }
      }
    },
    maxRenewals: { 
      type: Number, 
      default: 2, 
      min: 0 
    },
    loanPeriodDays: { 
      type: Number, 
      required: true, 
      min: 1,
      default: function() {
        // Default loan periods based on membership type
        switch (this.membershipType) {
          case 'student': return 14;
          case 'faculty': return 30;
          case 'staff': return 21;
          case 'alumni': return 7;
          default: return 14;
        }
      }
    }
  },
  currentBorrowings: { 
    type: Number, 
    default: 0, 
    min: 0 
  },
  totalFines: { 
    type: Number, 
    default: 0, 
    min: 0 
  },
  accountStatus: { 
    type: String, 
    enum: ['active', 'suspended', 'blocked'], 
    default: 'active',
    index: true
  },
  suspensionReason: { type: String },
  suspensionEndDate: { type: Date },
  joinDate: { 
    type: Date, 
    default: Date.now 
  },
  lastActivity: { 
    type: Date, 
    default: Date.now,
    index: true
  },
  preferences: {
    notifications: { 
      type: Boolean, 
      default: true 
    },
    reminderDays: { 
      type: Number, 
      default: 3, 
      min: 1, 
      max: 7 
    }
  }
});

// Compound indexes for better query performance
LibraryUserProfileSchema.index({ membershipNumber: 1, accountStatus: 1 });
LibraryUserProfileSchema.index({ membershipType: 1, accountStatus: 1 });
LibraryUserProfileSchema.index({ totalFines: 1, accountStatus: 1 });

// Middleware to generate membership number if not provided
LibraryUserProfileSchema.pre('save', async function(next) {
  if (!this.membershipNumber) {
    const year = new Date().getFullYear();
    const typePrefix = (this.membershipType as string).substring(0, 3).toUpperCase();
    
    // Find the last membership number for this type and year
    const lastMember = await mongoose.model('LibraryUserProfile').findOne({
      membershipType: this.membershipType,
      membershipNumber: new RegExp(`^${year}${typePrefix}`)
    }).sort({ membershipNumber: -1 });
    
    let nextNumber = 1;
    if (lastMember) {
      const lastNumber = parseInt(lastMember.membershipNumber.slice(-4));
      nextNumber = lastNumber + 1;
    }
    
    this.membershipNumber = `${year}${typePrefix}${nextNumber.toString().padStart(4, '0')}`;
  }
  next();
});

// Middleware to check suspension status
LibraryUserProfileSchema.pre('save', function(next) {
  if (this.accountStatus === 'suspended' && this.suspensionEndDate && new Date() > this.suspensionEndDate) {
    this.accountStatus = 'active';
    this.suspensionReason = undefined;
    this.suspensionEndDate = undefined;
  }
  next();
});

// Method to check if user can borrow books
LibraryUserProfileSchema.methods.canBorrow = function(): boolean {
  return this.accountStatus === 'active' && 
         this.currentBorrowings < this.borrowingLimits.maxBooks &&
         this.totalFines < 50.00; // $50 fine limit
};

// Method to check if user has outstanding fines
LibraryUserProfileSchema.methods.hasOutstandingFines = function(): boolean {
  return this.totalFines > 0;
};

// Method to update last activity
LibraryUserProfileSchema.methods.updateActivity = function(): void {
  this.lastActivity = new Date();
};

// Method to suspend account
LibraryUserProfileSchema.methods.suspend = function(reason: string, endDate?: Date): void {
  this.accountStatus = 'suspended';
  this.suspensionReason = reason;
  this.suspensionEndDate = endDate;
};

// Method to activate account
LibraryUserProfileSchema.methods.activate = function(): void {
  this.accountStatus = 'active';
  this.suspensionReason = undefined;
  this.suspensionEndDate = undefined;
};

// Static method to find users with outstanding fines
LibraryUserProfileSchema.statics.findWithOutstandingFines = function() {
  return this.find({
    totalFines: { $gt: 0 },
    accountStatus: { $ne: 'blocked' }
  });
};

// Static method to find inactive users
LibraryUserProfileSchema.statics.findInactive = function(days: number = 90) {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);
  
  return this.find({
    lastActivity: { $lt: cutoffDate },
    accountStatus: 'active'
  });
};

export default mongoose.model<ILibraryUserProfile>('LibraryUserProfile', LibraryUserProfileSchema);