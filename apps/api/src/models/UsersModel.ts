import mongoose, { Document, Schema } from "mongoose";
import bcrypt from "bcryptjs";

export type UserRole =
  | "super_admin"
  | "admin"
  | "manager"
  | "sales"
  | "support"
  | "customer";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  brand: string;
  isActive: boolean;

  phone?: string;
  avatar?: string;
  gender?: 'male' | 'female' | 'other';
  dateOfBirth?: Date;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;

  comparePassword(password: string): Promise<boolean>;
}

const UsersSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["super_admin", "admin", "manager", "sales", "support","customer"],
      default: "customer",
    },

    brand: {
      type: String,
      enum: ["magikpro", "nutrinative"],
      default: "magikpro",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
    
    phone: {
      type: String,
      trim: true,
    },

    avatar: {
      type: String,
      default: null,
    },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
    },

    dateOfBirth: {
      type: Date,
    },

    resetPasswordToken: {
      type: String,
      index: true
    },
    resetPasswordExpires: {
      type: Date
    },
    
  },
  { timestamps: true }
);

UsersSchema.index({ email: 1, brand: 1 }, { unique: true });

UsersSchema.pre("save", async function() {
  try {
    if (!this.isModified("password")) {
      return;
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  } catch (error) {
    throw error;
  }
});


UsersSchema.methods.comparePassword = async function (password: string) {
  return bcrypt.compare(password, this.password);
};

export default mongoose.model<IUser>("User", UsersSchema);