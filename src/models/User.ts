import { Schema, model, Document } from "mongoose";

export interface IUser extends Document {
  Fullname: string;
  email: string;
  password: string;
}

const userSchema = new Schema<IUser>(
  {
    Fullname: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

export const User = model<IUser>("User", userSchema);
