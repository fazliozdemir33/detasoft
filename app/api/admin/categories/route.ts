import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const categories = await (prisma as any).category.findMany({
      orderBy: { name: 'asc' }
    });
    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json({ error: 'Kategoriler yüklenemedi' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { name } = await request.json();
    if (!name) return NextResponse.json({ error: 'İsim gerekli' }, { status: 400 });

    const category = await (prisma as any).category.create({
      data: { name }
    });
    
    // Log activity
    if ((prisma as any).activity) {
      await (prisma as any).activity.create({
        data: {
          action: `Yeni kategori eklendi: ${name}`,
          type: 'SYSTEM'
        }
      });
    }

    return NextResponse.json(category);
  } catch (error) {
    return NextResponse.json({ error: 'Kategori eklenemedi' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();
    await (prisma as any).category.delete({
      where: { id }
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Kategori silinemedi' }, { status: 500 });
  }
}
