import { NextResponse } from "next/server";

const DEMO_SECRET_KEY = "1x0000000000000000000000000000000AA";

export async function POST(request: Request) {
  try {
    const payload = await request.json().catch(() => null);
    const token: unknown = payload?.token;

    // Cloudflare tokens are at most 2048 characters
    if (typeof token !== "string" || !token || token.length > 2048) {
      return NextResponse.json(
        { success: false, message: "Token is required" },
        { status: 400 },
      );
    }

    const useDemo = process.env.NEXT_PUBLIC_USE_TURNSTILE_DEMO === "true";
    const secretKey = useDemo
      ? DEMO_SECRET_KEY
      : process.env.TURNSTILE_SECRET_KEY;

    if (!secretKey) {
      console.error("Turnstile secret key is missing.");
      return NextResponse.json(
        { success: false, message: "Configuration error" },
        { status: 500 },
      );
    }

    const verificationUrl =
      "https://challenges.cloudflare.com/turnstile/v0/siteverify";

    const body = new URLSearchParams({
      secret: secretKey,
      response: token,
    });

    const response = await fetch(verificationUrl, {
      method: "POST",
      body: body.toString(),
      signal: AbortSignal.timeout(10_000),
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    const verificationResult = await response.json();

    if (!verificationResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Turnstile verification failed",
          errors: verificationResult["error-codes"],
        },
        { status: 400 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error during Turnstile validation:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
