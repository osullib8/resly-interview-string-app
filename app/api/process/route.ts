import { NextRequest, NextResponse } from "next/server";
import { svc } from "../../../service";
import log from "../../../logger";
import { GetResponse } from "../types/GetResponse";
import { PostResponse } from "../types/PostResponse";
import { PostRequest } from "../types/PostRequest";

// Notes for here:
// request type would be nice

// Handle POST request
export async function POST(
  request: NextRequest,
): Promise<NextResponse<PostResponse>> {
  try {
    const inputStr = ((await request.json()) as PostRequest).str;

    if (!inputStr) {
      return NextResponse.json(
        { success: false, error: "No input" },
        { status: 400 },
      );
    }

    log.info("Processing string: " + inputStr);

    // Call the service method (which is empty and needs to be implemented)
    const result = svc.doTheStringThing(inputStr);

    // Save to database
    svc.saveData(inputStr, result);

    log.info("Processing complete");

    return NextResponse.json({
      success: true,
      result: result,
      original: inputStr,
    });
  } catch (e) {
    log.error("Error processing request: " + e);
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 },
    );
  }
}

// Handle GET request - return history
export async function GET(): Promise<NextResponse<GetResponse>> {
  try {
    const history = svc.getAll();

    log.info("Returning history");

    return NextResponse.json({
      success: true,
      history: history,
    });
  } catch (e) {
    log.error("Error processing request: " + e);
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 },
    );
  }
}
