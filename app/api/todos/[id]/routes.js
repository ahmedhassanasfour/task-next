import { dbConnection } from "@/lib/dbConnection";
import { todo } from "@/lib/models/todo";
import { NextResponse } from "next/server";

await dbConnection();

export async function GET(req, { params }) {
  try {
    const todoItem = await todo.findById(params.id);
    if (!todoItem)
      return NextResponse.json({ message: "Todo not found" }, { status: 404 });
    return NextResponse.json({ todo: todoItem });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    const { title, author } = await req.json();
    const updated = await todo.findByIdAndUpdate(
      params.id,
      { title, author },
      { new: true },
    );
    if (!updated)
      return NextResponse.json({ message: "Todo not found" }, { status: 404 });
    return NextResponse.json({ todo: updated });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const deleted = await todo.findByIdAndDelete(params.id);
    if (!deleted)
      return NextResponse.json({ message: "Todo not found" }, { status: 404 });
    return NextResponse.json({ message: "Todo deleted" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
