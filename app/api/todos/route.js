import { dbConnection } from "@/lib/dbConnection";
import { todo } from "@/lib/models/todo";
import { NextResponse } from "next/server";

await dbConnection();

export async function GET() {
  try {
    const todos = await todo.find();
    return NextResponse.json({ message: todos }, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { title, author } = await req.json();
    const todos = await todo.create({ title, author });
    return NextResponse.json(
      { message: "todo is created", todos },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
