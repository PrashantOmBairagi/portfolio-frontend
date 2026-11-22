import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const MAX_PAYLOAD_BYTES = 10 * 1024; // 10 KB payload size limit
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isAllowedOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  const headerToCheck = origin || referer;

  if (!headerToCheck) {
    // If no origin/referer header, inspect sec-fetch-site
    const secFetchSite = request.headers.get("sec-fetch-site");
    if (secFetchSite && secFetchSite !== "same-origin" && secFetchSite !== "same-site") {
      return false;
    }
    // Allow direct or same-origin non-browser requests without origin/referer only if not explicitly cross-site
    return true;
  }

  try {
    const url = new URL(headerToCheck);
    const hostHeader = request.headers.get("x-forwarded-host") || request.headers.get("host");

    // Same-host match (accounting for optional port)
    if (hostHeader) {
      const hostOnly = hostHeader.split(":")[0].toLowerCase();
      if (url.host.toLowerCase() === hostHeader.toLowerCase() || url.hostname.toLowerCase() === hostOnly) {
        return true;
      }
    }

    const hostname = url.hostname.toLowerCase();
    if (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "prashantbairagi.tech" ||
      hostname.endsWith(".prashantbairagi.tech") ||
      hostname.endsWith(".vercel.app")
    ) {
      return true;
    }

    return false;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    // 1. Origin check
    if (!isAllowedOrigin(request)) {
      return NextResponse.json(
        { error: "Forbidden: origin not allowed" },
        { status: 403 }
      );
    }

    // 2. Payload size cap
    const contentLength = request.headers.get("content-length");
    if (contentLength && parseInt(contentLength, 10) > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        { error: "Payload too large: maximum 10KB allowed" },
        { status: 413 }
      );
    }

    const rawBody = await request.text();
    if (rawBody.length > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        { error: "Payload too large: maximum 10KB allowed" },
        { status: 413 }
      );
    }

    let body: Record<string, unknown>;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON body" },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Invalid request payload format" },
        { status: 400 }
      );
    }

    // 3. Honeypot check: inspect 'website' field
    // If populated by a bot, return an innocuous success response without forwarding to AWS Lambda
    if (body.website && typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { success: true, message: "Message received successfully" },
        { status: 200 }
      );
    }

    // 4. Schema/field validation
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";

    const fieldErrors: Record<string, string> = {};

    if (!name || name.length < 1) {
      fieldErrors.name = "Name is required";
    } else if (name.length > 100) {
      fieldErrors.name = "Name must not exceed 100 characters";
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      fieldErrors.email = "Please enter a valid email address";
    } else if (email.length > 100) {
      fieldErrors.email = "Email must not exceed 100 characters";
    }

    if (!message || message.length < 1) {
      fieldErrors.message = "Message must not be empty";
    } else if (message.length > 2000) {
      fieldErrors.message = "Message must not exceed 2000 characters";
    }

    if (phone && phone.length > 30) {
      fieldErrors.phone = "Phone number is too long";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(fieldErrors, { status: 400 });
    }

    // 5. Forward validated & sanitized payload to AWS Lambda upstream
    const forwardPayload: Record<string, string> = {
      name,
      email,
      message,
    };
    if (phone) {
      forwardPayload.phone = phone;
    }

    const res = await fetch("https://aws.api.prashantbairagi.tech/contact-api/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(forwardPayload),
      cache: "no-store",
    });

    const contentType = res.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      const data = await res.json();
      return NextResponse.json(data, { status: res.status });
    }
    const text = await res.text();
    return new NextResponse(text, { status: res.status });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Proxy fetch failed" },
      { status: 502 }
    );
  }
}
