import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Book } from "@/models/Book";
import { Shelf } from "@/models/Shelf";
import { getAuthUser } from "@/lib/auth";
import mongoose from "mongoose";

export async function GET(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const userIdObj = new mongoose.Types.ObjectId(user.userId);

    const [
      totalBooks,
      reading,
      completed,
      wantToRead,
      shelfCount,
      recentBooks,
    ] = await Promise.all([
      Book.countDocuments({ userId: userIdObj }),
      Book.countDocuments({ userId: userIdObj, status: "reading" }),
      Book.countDocuments({ userId: userIdObj, status: "completed" }),
      Book.countDocuments({ userId: userIdObj, status: "want-to-read" }),
      Shelf.countDocuments({ userId: userIdObj }),
      Book.find({ userId: userIdObj })
        .sort({ createdAt: -1 })
        .limit(5)
        .populate("shelfId", "name color")
        .lean(),
    ]);

    return NextResponse.json(
      {
        stats: {
          totalBooks,
          reading,
          completed,
          wantToRead,
          shelfCount,
        },
        recentBooks,
        user: {
          name: user.name,
          email: user.email,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("GET /api/dashboard error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}
