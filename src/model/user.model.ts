import mongoose, { Document } from "mongoose";
import { AccountType, ROLE_VALUES } from "@/constants/constants";

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  image?: string;
  phone?: string;
  role: AccountType;

  // Vendor fields
  shopName?: string;
  shopAddress?: string;
  gstNumber?: string;
  isApproved?: boolean;
  verificationStatus?: "pending" | "approved" | "rejected";
  requestAt?: Date;
  approvedAt?: Date;
  rejectedReason?: string;

  vendorProducts?: mongoose.Types.ObjectId[];
  orders?: mongoose.Types.ObjectId[];

  cart?: {
    product: mongoose.Types.ObjectId;
    quantity: number;
  }[];
}

const userSchema = new mongoose.Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    password: {
      type: String,
      select: false, // for security
    },

    image: {
      type: String,
    },

    phone: {
      type: String,
    },

    role: {
      type: String,
      enum: ROLE_VALUES,
      default: "USER",
      index: true,
    },

    // Vendor Specific
    shopName: String,
    shopAddress: String,
    gstNumber: String,

    isApproved: {
      type: Boolean,
      default: false,
    },

    verificationStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    requestAt: Date,
    approvedAt: Date,
    rejectedReason: String,

    vendorProducts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
      },
    ],

    orders: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Order",
      },
    ],

    cart: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
        },
        quantity: {
          type: Number,
          default: 1,
          min: 1,
        },
      },
    ],
  },
  { timestamps: true }
);

const User =
  mongoose.models.User ||
  mongoose.model<IUser>("User", userSchema);

export default User;
