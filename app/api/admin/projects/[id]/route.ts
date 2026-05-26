import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    if (!id || id === 'undefined') {
       return NextResponse.json({ error: 'Geçersiz ID' }, { status: 400 });
    }

    const project = await prisma.project.findUnique({
      where: { id }
    });
    if (!project) return NextResponse.json({ error: 'Proje bulunamadı' }, { status: 404 });
    return NextResponse.json(project);
  } catch (error) {
    console.error("GET PROJECT ERROR:", error);
    return NextResponse.json({ error: 'Proje yüklenemedi' }, { status: 500 });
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

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    if (!id || id === 'undefined') {
       return NextResponse.json({ error: 'Geçersiz ID' }, { status: 400 });
    }

    const body = await req.json();
    const { name, type, image, year, description, order, gallery, title } = body;

    let baseSlug = createSlug(name);
    let slug = baseSlug;
    let counter = 1;
    while (true) {
      const existing = await prisma.project.findFirst({ where: { slug, NOT: { id } } });
      if (!existing) break;
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    const project = await prisma.project.update({
      where: { id },
      data: {
        name,
        slug,
        type,
        image,
        year,
        title,
        description,
        gallery,
        order: parseInt(order) || 0
      }
    });

    return NextResponse.json(project);
  } catch (error) {
    console.error("PUT PROJECT ERROR:", error);
    return NextResponse.json({ error: 'Proje güncellenemedi' }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    if (!id || id === 'undefined') {
       return NextResponse.json({ error: 'Geçersiz ID' }, { status: 400 });
    }

    await prisma.project.delete({
      where: { id }
    });
    return NextResponse.json({ message: 'Proje silindi' });
  } catch (error) {
    console.error("DELETE PROJECT ERROR:", error);
    return NextResponse.json({ error: 'Proje silinemedi' }, { status: 500 });
  }
}
