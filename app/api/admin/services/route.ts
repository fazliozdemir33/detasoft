import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const services = await prisma.service.findMany({
      orderBy: { order: 'asc' }
    });
    return NextResponse.json(services);
  } catch (error: any) {
    console.error("API ERROR (GET SERVICES):", error);
    return NextResponse.json({ error: 'Hizmetler yüklenemedi' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, description, icon, order } = body;

    const service = await prisma.service.create({
      data: {
        title,
        description,
        icon: icon || "Monitor",
        order: parseInt(order) || 0
      }
    });

    return NextResponse.json(service);
  } catch (error: any) {
    console.error("API ERROR (POST SERVICE):", error);
    return NextResponse.json({ error: 'Hizmet oluşturulamadı' }, { status: 500 });
  }
}
