import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Book } from "@/models/Book";
import { getAuthUser } from "@/lib/auth";
import { BookSchema } from "@/lib/validations/book";
import mongoose from "mongoose";

export async function GET(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status") || "";
    const shelfId = searchParams.get("shelfId") || "";
    const sort = searchParams.get("sort") || "newest";

    await connectDB();

    const query: Record<string, any> = {
      userId: new mongoose.Types.ObjectId(user.userId),
    };

    if (search.trim()) {
      query.$or = [
        { title: { $regex: search.trim(), $options: "i" } },
        { author: { $regex: search.trim(), $options: "i" } },
      ];
    }

    if (status) {
      query.status = status;
    }

    if (shelfId) {
      if (shelfId === "none") {
        query.shelfId = null;
      } else if (mongoose.Types.ObjectId.isValid(shelfId)) {
        query.shelfId = new mongoose.Types.ObjectId(shelfId);
      }
    }

    const sortOption: Record<string, 1 | -1> =
      sort === "oldest" ? { createdAt: 1 } : { createdAt: -1 };

    const books = await Book.find(query)
      .sort(sortOption)
      .populate("shelfId", "name color")
      .lean();

    return NextResponse.json({ books }, { status: 200 });
  } catch (error: any) {
    console.error("GET /api/books error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch books" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validation = BookSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid input", details: validation.error.format() },
        { status: 400 }
      );
    }

    await connectDB();

    const bookData = {
      ...validation.data,
      userId: new mongoose.Types.ObjectId(user.userId),
      shelfId: validation.data.shelfId ? new mongoose.Types.ObjectId(validation.data.shelfId) : null,
    };

    const newBook = await Book.create(bookData);
    const populatedBook = await Book.findById(newBook._id).populate("shelfId", "name color").lean();

    return NextResponse.json({ book: populatedBook }, { status: 201 });
  } catch (error: any) {
    console.error("POST /api/books error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create book" },
      { status: 500 }
    );
  }
}
