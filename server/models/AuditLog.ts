import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAuditLog extends Document {
  actor_id?: mongoose.Types.ObjectId;
  action: string;
  resource_type: string;
  resource_id?: mongoose.Types.ObjectId;
  details?: any;
  ip_address?: string;
  user_agent?: string;
  createdAt: Date;
}

export interface IAuditLogModel extends Model<IAuditLog> {
  log(
    action: string,
    resourceType: string,
    actorId?: mongoose.Types.ObjectId | string,
    resourceId?: mongoose.Types.ObjectId,
    details?: any,
    ipAddress?: string,
    userAgent?: string
  ): Promise<IAuditLog>;
}

const AuditLogSchema: Schema = new Schema({
  actor_id: { 
    type: Schema.Types.ObjectId, 
    ref: 'User',
    index: true
  },
  action: { 
    type: String, 
    required: true,
    trim: true,
    maxlength: 100,
    index: true
  },
  resource_type: { 
    type: String, 
    required: true,
    trim: true,
    maxlength: 50,
    index: true
  },
  resource_id: { 
    type: Schema.Types.ObjectId,
    index: true
  },
  details: { 
    type: Schema.Types.Mixed 
  },
  ip_address: {
    type: String,
    trim: true
  },
  user_agent: {
    type: String,
    trim: true
  }
}, { 
  timestamps: { createdAt: true, updatedAt: false }
});

// Compound indexes for common queries
AuditLogSchema.index({ actor_id: 1, createdAt: -1 });
AuditLogSchema.index({ resource_type: 1, resource_id: 1, createdAt: -1 });
AuditLogSchema.index({ action: 1, createdAt: -1 });
AuditLogSchema.index({ createdAt: -1 });

// TTL index to auto-delete old logs after 1 year (optional)
AuditLogSchema.index({ createdAt: 1 }, { expireAfterSeconds: 31536000 });

// Static method to log an action
AuditLogSchema.statics.log = async function(
  action: string,
  resourceType: string,
  actorId?: mongoose.Types.ObjectId | string,
  resourceId?: mongoose.Types.ObjectId,
  details?: any,
  ipAddress?: string,
  userAgent?: string
) {
  return this.create({
    actor_id: actorId,
    action,
    resource_type: resourceType,
    resource_id: resourceId,
    details,
    ip_address: ipAddress,
    user_agent: userAgent
  });
};

export default mongoose.model<IAuditLog, IAuditLogModel>('AuditLog', AuditLogSchema);
