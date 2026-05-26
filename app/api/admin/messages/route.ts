import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    if (!prisma) {
      return NextResponse.json({ error: 'Database not ready' }, { status: 500 });
    }

    const client = prisma as any;
    if (!client.message) {
      return NextResponse.json({ error: 'Message model not found. Restart server.' }, { status: 500 });
    }

    const messages = await client.message.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(messages);
  } catch (error) {
    console.error("GET messages error:", error);
    return NextResponse.json({ error: 'Mesajlar yüklenemedi' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const client = prisma as any;
    if (!client.message) {
      return NextResponse.json({ error: 'Message model not found' }, { status: 500 });
    }

    const { id, status } = await request.json();
    const message = await client.message.update({
      where: { id },
      data: { status }
    });
    return NextResponse.json(message);
  } catch (error) {
    return NextResponse.json({ error: 'Mesaj güncellenemedi' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const client = prisma as any;
    if (!client.message) {
      return NextResponse.json({ error: 'Message model not found' }, { status: 500 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID gerekli' }, { status: 400 });

    await client.message.delete({
      where: { id }
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Mesaj silinemedi' }, { status: 500 });
  }
}
