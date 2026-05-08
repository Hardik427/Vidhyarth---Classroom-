import mongoose, { Schema, Document, models } from 'mongoose';

export interface IAssignment extends Document {
  title: string;
  description?: string;
  dueDate: Date;
  classId: mongoose.Types.ObjectId;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
}

const AssignmentSchema = new Schema<IAssignment>(
  { 
    title: { type: String, required: true },
    description: String,
    dueDate: { type: Date, required: true },
    classId: { type: Schema.Types.ObjectId, ref: 'Class', required: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

export default models.Assignment || mongoose.model<IAssignment>('Assignment', AssignmentSchema);
