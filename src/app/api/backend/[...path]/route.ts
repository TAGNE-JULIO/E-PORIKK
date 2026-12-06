import { NextRequest } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function resolveBackendBaseUrl(): string {
  const raw =
    process.env.BACKEND_INTERNAL_URL ||
    (process.env.BACKEND_HOST
      ? process.env.BACKEND_HOST.startsWith("http")
        ? process.env.BACKEND_HOST
        : `https://${process.env.BACKEND_HOST}`
      : "") ||
    (process.env.NEXT_PUBLIC_API_URL && !process.env.NEXT_PUBLIC_API_URL.startsWith("/")
      ? process.env.NEXT_PUBLIC_API_URL
      : "") ||
    "http://127.0.0.1:3333";

  const trimmed = raw.trim().replace(/\/+$/, "");
  return trimmed.endsWith("/api") ? trimmed : `${trimmed}/api`;
}

async function proxyRequest(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  const targetBase = resolveBackendBaseUrl();
  const targetUrl = `${targetBase}/${path.join("/")}${request.nextUrl.search}`;

  const headers = new Headers();
  const forwardHeaderNames = ["authorization", "content-type", "accept", "cookie", "user-agent"];
  for (const name of forwardHeaderNames) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  const body = hasBody ? await request.arrayBuffer() : undefined;

  try {
    const upstream = await fetch(targetUrl, {
      method: request.method,
      headers,
      body: body && body.byteLength > 0 ? body : undefined,
      redirect: "manual",
      cache: "no-store",
    });

    const responseHeaders = new Headers();
    upstream.headers.forEach((value, key) => {
      const lower = key.toLowerCase();
      if (lower !== "content-encoding" && lower !== "transfer-encoding" && lower !== "connection") {
        responseHeaders.append(key, value);
      }
    });

    return new Response(upstream.body, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("Backend proxy error:", error);
    return Response.json(
      { message: "Le serveur API est en cours de démarrage ou temporairement indisponible. Réessayez dans quelques secondes." },
      { status: 502 },
    );
  }
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PUT = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
export const OPTIONS = proxyRequest;
export const HEAD = proxyRequest;
