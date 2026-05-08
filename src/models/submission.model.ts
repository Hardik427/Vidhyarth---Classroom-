import mongoose, { Schema, Document, models } from 'mongoose';

export interface ISubmission extends Document {
  assignmentId: mongoose.Types.ObjectId;
  studentId: mongoose.Types.ObjectId;
  fileUrl: string;
  submittedAt: Date;
  grade?: number;
  feedback?: string;
}

const SubmissionSchema = new Schema<ISubmission>(
  {
    assignmentId: { type: Schema.Types.ObjectId, ref: 'Assignment', required: true },
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    fileUrl: { type: String, required: true },
    submittedAt: { type: Date, default: Date.now },
    grade: Number,
    feedback: String,
  },
  { timestamps: true }
);

export default models.Submission || mongoose.model<ISubmission>('Submission', SubmissionSchema);
