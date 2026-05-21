import { NextRequest, NextResponse } from 'next/server';

export async function ariaHandler(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const path = (await params).path.join('/');
  const searchParams = request.nextUrl.searchParams.toString();
  const backendUrl = `https://super-admin.aungsha.com/api/${path}${searchParams ? `?${searchParams}` : ''}`;

  const headers = new Headers(request.headers);
  // Strip headers that cause CORS issues on the backend
  headers.delete('host');
  headers.delete('origin');
  headers.delete('referer');

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    const body = ['GET', 'HEAD'].includes(request.method)
      ? undefined
      : await request.text();

    const response = await fetch(backendUrl, {
      method: request.method,
      headers: headers,
      body: body,
      cache: 'no-store',
      signal: controller.signal,
    }).finally(() => clearTimeout(timeout));

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error) {
    console.error('Proxy error:', error);
    return NextResponse.json(
      { message: 'Internal Server Error through Proxy' },
      { status: 500 }
    );
  }
}

export const GET = ariaHandler;
export const POST = ariaHandler;
export const PUT = ariaHandler;
export const DELETE = ariaHandler;
export const PATCH = ariaHandler;
