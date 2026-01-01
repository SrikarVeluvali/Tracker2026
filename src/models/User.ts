import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  emailVerified: Date | null;
  password?: string;
  image?: string;
  settings: {
    timezone: string;
    weekStartsOn: 0 | 1;
    theme: "light" | "dark" | "system";
  };
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [50, "Name cannot be more than 50 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"],
    },
    emailVerified: {
      type: Date,
      default: null,
    },
    password: {
      type: String,
      select: false,
      minlength: [6, "Password must be at least 6 characters"],
    },
    image: {
      type: String,
    },
    settings: {
      timezone: {
        type: String,
        default: "UTC",
      },
      weekStartsOn: {
        type: Number,
        default: 0,
        enum: [0, 1],
      },
      theme: {
        type: String,
        default: "system",
        enum: ["light", "dark", "system"],
      },
    },
  },
  {
    timestamps: true,
  }
);

const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export default User;
