import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const categories = await (prisma as any).projectCategory.findMany({
      orderBy: { name: 'asc' }
    });
    return NextResponse.json(categories);
  } catch (error: any) {
    console.error('[PROJECT_CATEGORIES_GET]', error);
    return NextResponse.json({ error: 'Kategoriler yüklenemedi' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { name } = await request.json();
    if (!name) return NextResponse.json({ error: 'İsim gerekli' }, { status: 400 });

    const category = await (prisma as any).projectCategory.create({
      data: { name }
    });
    
    // Log activity
    if ((prisma as any).activity) {
      await (prisma as any).activity.create({
        data: {
          action: `Yeni proje kategorisi eklendi: ${name}`,
          type: 'SYSTEM'
        }
      });
    }

    return NextResponse.json(category);
  } catch (error: any) {
    console.error('[PROJECT_CATEGORIES_POST]', error);
    return NextResponse.json({ error: 'Kategori eklenemedi' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();
    await (prisma as any).projectCategory.delete({
      where: { id }
    });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('[PROJECT_CATEGORIES_DELETE]', error);
    return NextResponse.json({ error: 'Kategori silinemedi' }, { status: 500 });
  }
}
