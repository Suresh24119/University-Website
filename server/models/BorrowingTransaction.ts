import mongoose, { Schema, Document } from 'mongoose';

export interface IBorrowingTransaction extends Document {
  bookId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  userType: 'student' | 'faculty' | 'staff';
  borrowDate: Date;
  dueDate: Date;
  returnDate?: Date;
  renewalCount: number;
  maxRenewals: number;
  status: 'active' | 'returned' | 'overdue' | 'lost';
  fineAmount: number;
  finePaid: boolean;
  notes?: string;
  issuedBy: mongoose.Types.ObjectId;
  returnedTo?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
  calculateFine(): number;
  isOverdue(): boolean;
  canRenew(): boolean;
}

const BorrowingTransactionSchema: Schema = new Schema({
  bookId: { 
    type: Schema.Types.ObjectId, 
    ref: 'Book', 
    required: true,
    index: true
  },
  userId: { 
    type: Schema.Types.ObjectId, 
    ref: 'User', 
    required: true,
    index: true
  },
  userType: { 
    type: String, 
    enum: ['student', 'faculty', 'staff'], 
    required: true 
  },
  borrowDate: { 
    type: Date, 
    default: Date.now,
    index: true
  },
  dueDate: { 
    type: Date, 
    required: true,
    index: true
  },
  returnDate: { type: Date },
  renewalCount: { 
    type: Number, 
    default: 0, 
    min: 0 
  },
  maxRenewals: { 
    type: Number, 
    default: 2, 
    min: 0 
  },
  status: { 
    type: String, 
    enum: ['active', 'returned', 'overdue', 'lost'], 
    default: 'active',
    index: true
  },
  fineAmount: { 
    type: Number, 
    default: 0, 
    min: 0 
  },
  finePaid: { 
    type: Boolean, 
    default: false 
  },
  notes: { type: String },
  issuedBy: { 
    type: Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  returnedTo: { 
    type: Schema.Types.ObjectId, 
    ref: 'User' 
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Compound indexes for better query performance
BorrowingTransactionSchema.index({ userId: 1, status: 1, dueDate: 1 });
BorrowingTransactionSchema.index({ bookId: 1, status: 1 });
BorrowingTransactionSchema.index({ dueDate: 1, status: 1 });
BorrowingTransactionSchema.index({ borrowDate: 1, returnDate: 1 });

// Middleware to update the updatedAt field
BorrowingTransactionSchema.pre('save', function(this: IBorrowingTransaction, next) {
  this.updatedAt = new Date();
  next();
});

// Middleware to check for overdue status
BorrowingTransactionSchema.pre('save', function(this: IBorrowingTransaction, next) {
  if (this.status === 'active' && new Date() > this.dueDate) {
    this.status = 'overdue';
    this.fineAmount = this.calculateFine();
  }
  next();
});

// Method to calculate fine based on overdue days
BorrowingTransactionSchema.methods.calculateFine = function(): number {
  if (this.status !== 'overdue' && this.status !== 'returned') {
    return 0;
  }
  
  const currentDate = this.returnDate || new Date();
  const overdueDays = Math.ceil((currentDate.getTime() - this.dueDate.getTime()) / (1000 * 60 * 60 * 24));
  
  if (overdueDays <= 0) {
    return 0;
  }
  
  // Fine calculation: $0.50 per day for students, $1.00 per day for faculty/staff
  const dailyFine = this.userType === 'student' ? 0.50 : 1.00;
  return Math.round(overdueDays * dailyFine * 100) / 100; // Round to 2 decimal places
};

// Method to check if transaction is overdue
BorrowingTransactionSchema.methods.isOverdue = function(): boolean {
  return this.status === 'active' && new Date() > this.dueDate;
};

// Method to check if book can be renewed
BorrowingTransactionSchema.methods.canRenew = function(): boolean {
  return this.status === 'active' && 
         this.renewalCount < this.maxRenewals && 
         !this.isOverdue();
};

// Static method to find overdue transactions
BorrowingTransactionSchema.statics.findOverdue = function() {
  return this.find({
    status: 'active',
    dueDate: { $lt: new Date() }
  });
};

// Static method to find transactions due soon (within specified days)
BorrowingTransactionSchema.statics.findDueSoon = function(days: number = 3) {
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + days);
  
  return this.find({
    status: 'active',
    dueDate: { 
      $gte: new Date(),
      $lte: futureDate 
    }
  });
};

export default mongoose.model<IBorrowingTransaction>('BorrowingTransaction', BorrowingTransactionSchema);