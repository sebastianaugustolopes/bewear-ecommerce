import { toNextJsHandler } from "better-auth/next-js";

import { auth } from "@/lib/auth";

const { GET: authGET, POST: authPOST } = toNextJsHandler(auth.handler);

// Add CORS headers. When credentials are sent (cookies), the server must
// return a specific Origin value (can't use '*') and include
// 'Access-Control-Allow-Credentials: true'. We echo the request Origin
// when present and fall back to NEXT_PUBLIC_APP_URL.
const addCorsHeaders = (response: Response, request?: Request) => {
  const origin =
    request?.headers.get("origin") || process.env.NEXT_PUBLIC_APP_URL || "";
  if (origin) {
    response.headers.set("Access-Control-Allow-Origin", origin);
  }
  response.headers.set("Access-Control-Allow-Credentials", "true");
  response.headers.set(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS",
  );
  const reqHeaders =
    request?.headers.get("access-control-request-headers") ||
    "Content-Type, Authorization";
  response.headers.set("Access-Control-Allow-Headers", reqHeaders);
  return response;
};

export async function GET(request: Request) {
  try {
    const response = await authGET(request);
    return addCorsHeaders(response, request);
  } catch (err) {
    // Log server error and return a CORS-enabled 500 response
    // (Avoid leaking internal details to the client)

    console.error("Auth GET handler error:", err);
    const errorRes = new Response(
      JSON.stringify({ message: "Internal Server Error" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
    return addCorsHeaders(errorRes, request);
  }
}

export async function POST(request: Request) {
  try {
    const response = await authPOST(request);
    return addCorsHeaders(response, request);
  } catch (err) {
    // Log server error and return a CORS-enabled 500 response

    console.error("Auth POST handler error:", err);
    const errorRes = new Response(
      JSON.stringify({ message: "Internal Server Error" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    );
    return addCorsHeaders(errorRes, request);
  }
}

export async function OPTIONS(request: Request) {
  // Respond to CORS preflight with the same headers
  const preflight = new Response(null, { status: 204 });
  return addCorsHeaders(preflight, request);
}
