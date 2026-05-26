import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    if (!id || id === 'undefined') {
       return NextResponse.json({ error: 'Geçersiz ID' }, { status: 400 });
    }

    const service = await prisma.service.findUnique({
      where: { id }
    });
    if (!service) return NextResponse.json({ error: 'Hizmet bulunamadı' }, { status: 404 });
    return NextResponse.json(service);
  } catch (error) {
    console.error("GET SERVICE ERROR:", error);
    return NextResponse.json({ error: 'Hizmet yüklenemedi' }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    if (!id || id === 'undefined') {
       return NextResponse.json({ error: 'Geçersiz ID' }, { status: 400 });
    }

    const body = await req.json();
    const { title, description, icon, order } = body;

    const service = await prisma.service.update({
      where: { id },
      data: {
        title,
        description,
        icon,
        order: parseInt(order) || 0
      }
    });

    return NextResponse.json(service);
  } catch (error) {
    console.error("PUT SERVICE ERROR:", error);
    return NextResponse.json({ error: 'Hizmet güncellenemedi' }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    if (!id || id === 'undefined') {
       return NextResponse.json({ error: 'Geçersiz ID' }, { status: 400 });
    }

    await prisma.service.delete({
      where: { id }
    });
    return NextResponse.json({ message: 'Hizmet silindi' });
  } catch (error) {
    console.error("DELETE SERVICE ERROR:", error);
    return NextResponse.json({ error: 'Hizmet silinemedi' }, { status: 500 });
  }
}
