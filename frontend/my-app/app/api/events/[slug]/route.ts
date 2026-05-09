import connectDB from "@/lib/mongodb";
import Event from "@/database/event.model";
import { NextRequest, NextResponse } from "next/server";

/**
 * GET handler to fetch a single event by its slug.
 *
 * @param req - The incoming NextRequest
 * @param context - The context containing route parameters
 * @returns NextResponse with the event data or an error message
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    // Await params for Next.js 15+ compatibility
    const { slug } = await params;

    // 1. Validate slug presence
    if (!slug) {
      return NextResponse.json(
        { message: "Event slug is required" },
        { status: 400 },
      );
    }

    // 2. Connect to the database
    await connectDB();

    // 3. Query the event by slug
    // Using .lean() for better performance as we only need to read data
    const event = await Event.findOne({ slug }).lean();

    // 4. Handle Case: Event not found
    if (!event) {
      return NextResponse.json(
        { message: `Event with slug '${slug}' not found` },
        { status: 404 },
      );
    }

    // 5. Return the event data
    return NextResponse.json(
      {
        message: "Event fetched successfully",
        event,
      },
      { status: 200 },
    );
  } catch (error: unknown) {
    console.error("Error fetching event by slug:", error);

    // 6. Handle unexpected errors

    return NextResponse.json(
      {
        message: "Failed to fetch event",
      },
      { status: 500 },
    );
  }
}
