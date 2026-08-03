import mongoose, { Schema, Document, Model } from "mongoose";

export interface IBook extends Document {
  _id: mongoose.Types.ObjectId;
  title: string;
  author: string;
  genre?: string;
  description?: string;
  status: "want-to-read" | "reading" | "completed";
  rating: number;
  coverImage?: string;
  shelfId?: mongoose.Types.ObjectId | null;
  userId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const BookSchema = new Schema<IBook>(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    genre: { type: String, default: "" },
    description: { type: String, default: "" },
    status: {
      type: String,
      enum: ["want-to-read", "reading", "completed"],
      default: "want-to-read",
      required: true,
    },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    coverImage: { type: String, default: "" },
    shelfId: { type: Schema.Types.ObjectId, ref: "Shelf", default: null, index: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  },
  { timestamps: true }
);

export const Book: Model<IBook> =
  mongoose.models.Book || mongoose.model<IBook>("Book", BookSchema);
