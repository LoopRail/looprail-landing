import { NextRequest, NextResponse } from "next/server";
import { google } from "googleapis";

// Function to add user data to Google Sheet
async function addToGoogleSheet(data: {
  email: string;
  firstName: string;
  ip: string;
  date: string;
  time: string;
}) {
  const { GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY, GOOGLE_SHEET_ID } =
    process.env;

  if (
    !GOOGLE_SERVICE_ACCOUNT_EMAIL ||
    !GOOGLE_PRIVATE_KEY ||
    !GOOGLE_SHEET_ID
  ) {
    console.error(
      "Google Sheet environment variables are not set. Please provide GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY, and GOOGLE_SHEET_ID.",
    );
    throw new Error("Google Sheet environment variables are not set");
  }

  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  const values = [[data.email, data.firstName, data.ip, data.date, data.time]];

  const response = await sheets.spreadsheets.values.append({
    spreadsheetId: GOOGLE_SHEET_ID,
    range: "Sheet1", // Assuming 'Sheet1' is your worksheet name. Adjust if different.
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values,
    },
  });
  console.log("Successfully added row to Google Sheet:", response.data);
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "127.0.0.1";

  const { email, firstName } = await req.json();

  if (!email) {
    return NextResponse.json({ error: "Email is required" }, { status: 400 });
  }

  // More robust email validation
  const emailRegex =
    /^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json(
      { error: "Invalid email format" },
      { status: 400 },
    );
  }

  // First name validation (only if provided)
  if (firstName) {
    const nameRegex = /^[a-zA-Z\s-']{2,50}$/;
    if (!nameRegex.test(firstName)) {
      return NextResponse.json(
        {
          error:
            "Invalid first name. It must be 2-50 characters long and contain only letters, spaces, hyphens, or apostrophes.",
        },
        { status: 400 },
      );
    }
  }

  try {
    const now = new Date();
    const date = now.toLocaleDateString();
    const time = now.toLocaleTimeString();

    // Add to Google Sheet
    await addToGoogleSheet({ email, firstName, ip, date, time });

    return NextResponse.json({ message: "Successfully joined the waitlist!" });
  } catch (error) {
    console.error("Unhandled error in POST /api/join-waitlist:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 },
    );
  }
}
