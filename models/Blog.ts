import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
    {
    name: String,
    password: String,
    content: String,
    },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);