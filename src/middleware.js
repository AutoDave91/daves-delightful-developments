import { NextResponse } from "next/server";

export function middleware(request) {
    const response = NextResponse.next();

    // Vercel sets this automatically in production; defaults to "US" locally
    const country = request.headers.get("x-vercel-ip-country") || "US";

    // START TESTING CODE //
    // const country = request.headers.get("x-vercel-ip-country") || "DE";
    // END TESTING CODE //

    response.cookies.set("ddd-country", country, {
        path: "/",
        sameSite: "lax",
        // Readable by client-side JS so the banner knows whether to show
        httpOnly: false,
    });

    return response;
}

export const config = {
    // Run on pages only, skip static assets and API routes
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};