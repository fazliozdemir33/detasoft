import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  // Client-side logout handles localStorage cleanup
  // This route just redirects to login page as a fallback
  return NextResponse.redirect(new URL('/admin/login', req.url));
}
