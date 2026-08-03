import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Shelf } from "@/models/Shelf";
import { Book } from "@/models/Book";
import { getAuthUser } from "@/lib/auth";
import { ShelfSchema } from "@/lib/validations/shelf";
import mongoose from "mongoose";

export async function GET(req: NextRequest) {
  try {
    const user = getAuthUser(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const userIdObj = new mongoose.Types.ObjectId(user.userId);

    const shelves = await Shelf.find({ userId: userIdObj })
      .sort({ createdAt: -1 })
      .lean();

    const bookCounts = await Book.aggregate([
      { $match: { userId: userIdObj, shelfId: { $ne: null } } },
      { $group: { _id: "$shelfId", count: { $sum: 1 } } },
    ]);

    const countMap = new Map<string, number>();
    bookCounts.forEach((item) => {
      if (item._id) {
        countMap.set(item._id.toString(), item.count);
      }
    });

    const shelvesWithCount = shelves.map((shelf) => ({
      ...shelf,
      bookCount: countMap.get(shelf._id.toString()) || 0,
    }));

    return NextResponse.json({ shelves: shelvesWithCount }, { status: 200 });
  } catch (error: any) {
    console.error("GET /api/shelves error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch shelves" },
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
    const validation = ShelfSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid input", details: validation.error.format() },
        { status: 400 }
      );
    }

    await connectDB();

    const shelfData = {
      ...validation.data,
      userId: new mongoose.Types.ObjectId(user.userId),
    };

    const newShelf = await Shelf.create(shelfData);

    return NextResponse.json(
      { shelf: { ...newShelf.toObject(), bookCount: 0 } },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("POST /api/shelves error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create shelf" },
      { status: 500 }
    );
  }
}
