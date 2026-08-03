import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Shelf } from "@/models/Shelf";
import { Book } from "@/models/Book";
import { getAuthUser } from "@/lib/auth";
import { ShelfUpdateSchema } from "@/lib/validations/shelf";
import mongoose from "mongoose";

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
      return NextResponse.json({ error: "Invalid shelf ID" }, { status: 400 });
    }

    const body = await req.json();
    const validation = ShelfUpdateSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid input", details: validation.error.format() },
        { status: 400 }
      );
    }

    await connectDB();

    const updatedShelf = await Shelf.findOneAndUpdate(
      { _id: id, userId: user.userId },
      { $set: validation.data },
      { new: true, runValidators: true }
    ).lean();

    if (!updatedShelf) {
      return NextResponse.json({ error: "Shelf not found" }, { status: 404 });
    }

    const bookCount = await Book.countDocuments({
      userId: user.userId,
      shelfId: id,
    });

    return NextResponse.json(
      { shelf: { ...updatedShelf, bookCount } },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("PUT /api/shelves/[id] error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update shelf" },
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
      return NextResponse.json({ error: "Invalid shelf ID" }, { status: 400 });
    }

    await connectDB();

    const deletedShelf = await Shelf.findOneAndDelete({
      _id: id,
      userId: user.userId,
    });

    if (!deletedShelf) {
      return NextResponse.json({ error: "Shelf not found" }, { status: 404 });
    }

    await Book.updateMany(
      { userId: user.userId, shelfId: id },
      { $set: { shelfId: null } }
    );

    return NextResponse.json(
      { message: "Shelf deleted successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("DELETE /api/shelves/[id] error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to delete shelf" },
      { status: 500 }
    );
  }
}
