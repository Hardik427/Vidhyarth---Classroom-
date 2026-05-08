import mongoose, { Schema, model, models } from 'mongoose';

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
    },
    role: {
      type: String,
      enum: ['student', 'teacher', 'admin'],
      default: 'student',
    },
    enrolledClasses: [
      { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Class' 
      }
    ],
    createdClasses: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Class',
      },
    ],
    profilePic: {
      type: String,
    },
  },
  { timestamps: true }
);


const User = models.User || model('User', UserSchema);

export default User;