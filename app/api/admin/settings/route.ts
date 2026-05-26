import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    if (!prisma) {
      console.error("CRITICAL: Prisma client is not initialized.");
      return NextResponse.json({ error: 'Database client not ready' }, { status: 500 });
    }

    const client = prisma as any;
    if (!client.settings) {
      console.error("CRITICAL: 'settings' model not found on Prisma client. Available models:", Object.keys(client).filter(k => !k.startsWith('_')));
      return NextResponse.json({ error: 'Settings model not found. Please restart server.' }, { status: 500 });
    }

    let settings = await client.settings.findUnique({
      where: { id: 'site-settings' }
    });

    if (!settings) {
      settings = await (prisma as any).settings.create({
        data: {
          id: 'site-settings',
          siteTitle: 'DetaSoft',
          siteDescription: 'Dijital Evrim Stüdyosu'
        }
      });
    }

    return NextResponse.json(settings);
  } catch (error) {
    console.error("Settings GET error:", error);
    return NextResponse.json({ error: 'Ayarlar yüklenemedi' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    if (!prisma) {
      console.error("CRITICAL: Prisma client is not initialized.");
      return NextResponse.json({ error: 'Database client not ready' }, { status: 500 });
    }

    const client = prisma as any;
    if (!client.settings) {
      return NextResponse.json({ error: 'Settings model not found. Please restart server.' }, { status: 500 });
    }

    const body = await request.json();
    const { id, updatedAt, ...validData } = body;
    
    const settings = await client.settings.upsert({
      where: { id: 'site-settings' },
      update: validData,
      create: {
        ...validData,
        id: 'site-settings'
      }
    });

    return NextResponse.json(settings);
  } catch (error) {
    console.error("Settings PUT error:", error);
    return NextResponse.json({ error: 'Ayarlar güncellenemedi' }, { status: 500 });
  }
}
