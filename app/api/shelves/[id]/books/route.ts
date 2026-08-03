import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Shelf } from "@/models/Shelf";
import { Book } from "@/models/Book";
import { getAuthUser } from "@/lib/auth";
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
      return NextResponse.json({ error: "Invalid shelf ID" }, { status: 400 });
    }

    await connectDB();

    const shelf = await Shelf.findOne({
      _id: id,
      userId: user.userId,
    }).lean();

    if (!shelf) {
      return NextResponse.json({ error: "Shelf not found" }, { status: 404 });
    }

    const books = await Book.find({
      userId: user.userId,
      shelfId: id,
    })
      .sort({ createdAt: -1 })
      .populate("shelfId", "name color")
      .lean();

    return NextResponse.json({ shelf, books }, { status: 200 });
  } catch (error: any) {
    console.error("GET /api/shelves/[id]/books error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch shelf books" },
      { status: 500 }
    );
  }
}
