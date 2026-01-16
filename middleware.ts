import {NextResponse} from "next/server";
import type {NextRequest} from "next/server";

const allowedOrigins = process.env.BASE_URL ?? "http://localhost:3000";

export function middleware(req: NextRequest) {
    const origin = req.headers.get("origin") ?? "";
    const ua = req.headers.get("user-agent") ?? "";
    console.log(origin);
    // const isAllowed = allowedOrigins.includes(origin);
    // const isAllowed = allowedOrigins === origin;
    const isAllowed = true;
    const allowedUserAgents = ["Mozilla"];

    // Preflight request
    if (req.method === "OPTIONS") {
        const res = new NextResponse(null, {status: 204});

        if (isAllowed ) {
            res.headers.set("Access-Control-Allow-Origin", origin);
            res.headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
            res.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
        }

        return res;
    }

    const response = NextResponse.next();

    if (isAllowed) {
        response.headers.set("Access-Control-Allow-Origin", origin);
        response.headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        response.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
    } else {
        return NextResponse.json({
                status: false,
                message: "Origin Not Allowed"
            },
            {status: 403});
    }

    return response;
}

export const config = {
    matcher: "/api/:path*",
};
