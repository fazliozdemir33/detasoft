import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { currentPassword, newPassword, email } = body;

    if (!currentPassword || !newPassword || !email) {
      return NextResponse.json({ error: 'Eksik bilgiler' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user || user.password !== currentPassword) {
      return NextResponse.json({ error: 'Mevcut şifre hatalı' }, { status: 401 });
    }

    await prisma.user.update({
      where: { email },
      data: { password: newPassword }
    });

    return NextResponse.json({ success: true, message: 'Şifre başarıyla güncellendi' });
  } catch (error) {
    console.error('Password change error:', error);
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 });
  }
}
