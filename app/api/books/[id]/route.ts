import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Book } from "@/models/Book";
import { getAuthUser } from "@/lib/auth";
import { BookUpdateSchema } from "@/lib/validations/book";
import mongoose from "mongoose";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = getAuthUser(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid book ID" }, { status: 400 });
    }

    await connectDB();

    const book = await Book.findOne({
      _id: id,
      userId: user.userId,
    })
      .populate("shelfId", "name color")
      .lean();

    if (!book) {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

    return NextResponse.json({ book }, { status: 200 });
  } catch (error: any) {
    console.error("GET /api/books/[id] error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch book" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = getAuthUser(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid book ID" }, { status: 400 });
    }

    const body = await req.json();
    const validation = BookUpdateSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid input", details: validation.error.format() },
        { status: 400 }
      );
    }

    await connectDB();

    const updateData: Record<string, any> = { ...validation.data };
    if ("shelfId" in updateData) {
      updateData.shelfId = updateData.shelfId
        ? new mongoose.Types.ObjectId(updateData.shelfId)
        : null;
    }

    const updatedBook = await Book.findOneAndUpdate(
      { _id: id, userId: user.userId },
      { $set: updateData },
      { new: true, runValidators: true }
    )
      .populate("shelfId", "name color")
      .lean();

    if (!updatedBook) {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

    return NextResponse.json({ book: updatedBook }, { status: 200 });
  } catch (error: any) {
    console.error("PUT /api/books/[id] error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update book" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = getAuthUser(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid book ID" }, { status: 400 });
    }

    await connectDB();

    const deletedBook = await Book.findOneAndDelete({
      _id: id,
      userId: user.userId,
    });

    if (!deletedBook) {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

    return NextResponse.json(
      { message: "Book deleted successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("DELETE /api/books/[id] error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to delete book" },
      { status: 500 }
    );
  }
}
