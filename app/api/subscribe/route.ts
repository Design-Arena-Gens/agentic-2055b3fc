import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email, role } = await req.json();
    if (!email || typeof email !== 'string') {
      return new Response(JSON.stringify({ ok: false, error: 'Invalid email' }), { status: 400 });
    }
    // In a real app, store to CRM/DB here. For now, just echo.
    return Response.json({ ok: true, email, role: role ?? 'Unknown' });
  } catch {
    return new Response(JSON.stringify({ ok: false }), { status: 400 });
  }
}
