import mongoose, { Schema, Document, models } from 'mongoose';
export interface IResource extends Document {
  title: string;
  description?: string;
  fileUrl: string;
  classId: mongoose.Types.ObjectId;
  uploadedBy: mongoose.Types.ObjectId;
  createdAt: Date;
}

const ResourceSchema = new Schema<IResource>(
  {
    title: { type: String, required: true },
    description: String,
    fileUrl: { type: String, required: true },
    classId: { type: Schema.Types.ObjectId, ref: 'Class', required: true },
    uploadedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

export default models.Resource || mongoose.model<IResource>('Resource', ResourceSchema);
