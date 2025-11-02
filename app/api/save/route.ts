import { NextResponse } from "next/server";

export interface Entry {
  url: string;
  username: string;
  password: string;
}

// Temporary in-memory storage
let entries: Entry[] = [];

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Entry;

    // Validate input fields
    if (!body.url || !body.username || !body.password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Push new entry
    entries.push(body);

    // Return response
    return NextResponse.json(
      { message: "Saved successfully", entries },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in POST route:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// Optional: GET route to fetch all entries
export async function GET() {
  return NextResponse.json({ entries });
}
