import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const serverStart = Date.now();
  const stats: any = {
    status: 'HEALTHY',
    serverTime: new Date().toISOString(),
  };

  try {
    const dbStart = Date.now();
    await prisma.$queryRaw`SELECT 1`;
    stats.database = 'CONNECTED';
    stats.dbLatency = `${Date.now() - dbStart}ms`;
    stats.totalLatency = `${Date.now() - serverStart}ms`;
    
    return NextResponse.json(stats);
  } catch (error) {
    return NextResponse.json({
      status: 'UNHEALTHY',
      database: 'DISCONNECTED',
      error: error instanceof Error ? error.message : 'Unknown error',
      totalLatency: `${Date.now() - serverStart}ms`
    }, { status: 500 });
  }
}
