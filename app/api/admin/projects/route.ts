import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { order: 'asc' }
    });
    return NextResponse.json(projects);
  } catch (error) {
    return NextResponse.json({ error: 'Projeler yüklenemedi' }, { status: 500 });
  }
}

function createSlug(text: string) {
  return text
    .toString()
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/i̇/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, type, image, description, order, year, title, gallery } = body;

    let baseSlug = createSlug(name);
    let slug = baseSlug;
    let counter = 1;
    while (await prisma.project.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    const project = await prisma.project.create({
      data: {
        name,
        slug,
        type,
        image,
        year: year || "24",
        title,
        description,
        gallery,
        order: parseInt(order) || 0
      }
    });

    // Log activity
    await (prisma as any).activity.create({
      data: {
        action: `Yeni proje eklendi: ${name}`,
        type: 'PROJECT'
      }
    }).catch(() => null);

    return NextResponse.json(project);
  } catch (error) {
    return NextResponse.json({ error: 'Proje oluşturulamadı' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ error: 'ID gerekli' }, { status: 400 });

    await prisma.project.delete({
      where: { id }
    });

    return NextResponse.json({ message: 'Proje silindi' });
  } catch (error) {
    return NextResponse.json({ error: 'Proje silinemedi' }, { status: 500 });
  }
}
