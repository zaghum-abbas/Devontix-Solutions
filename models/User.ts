import { Schema, model, models } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["Admin", "Developer"], default: "Developer" },
  },
  { timestamps: true }
);

// @ts-ignore
export default models.User || model("User", UserSchema);
