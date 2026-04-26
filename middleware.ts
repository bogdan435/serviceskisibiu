import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const primaryDomain = "serviceskisibiu.ro";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host");
  const normalizedHost = host?.split(":")[0];

  if (
    normalizedHost &&
    normalizedHost !== "localhost" &&
    normalizedHost !== "127.0.0.1" &&
    normalizedHost !== primaryDomain
  ) {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.hostname = primaryDomain;

    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}
