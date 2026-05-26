import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const ADMIN_EMAIL = 'admin@detasoft.com.tr';
const DEFAULT_PASSWORD = 'DetaSoft2026*';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;
    
    // 1. Try to find user in database
    let user = await prisma.user.findUnique({
      where: { email }
    });

    // 2. If no user exists in DB and credentials match default, create the user
    if (!user && email === ADMIN_EMAIL && password === DEFAULT_PASSWORD) {
      user = await prisma.user.create({
        data: {
          email: ADMIN_EMAIL,
          password: DEFAULT_PASSWORD, // Note: Plain text for simplicity as requested, but hashing is recommended
          name: 'Administrator'
        }
      });
    }

    // 3. Verify credentials
    if (user && user.password === password) {
      return NextResponse.json({ success: true, token: 'detasoft_admin_authenticated' });
    }
    
    return NextResponse.json({ error: 'Geçersiz e-posta veya şifre' }, { status: 401 });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 });
  }
}
