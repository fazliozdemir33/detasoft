import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const client = prisma as any;
    if (!client.project || !client.post || !client.service || !client.message || !client.activity) {
       return NextResponse.json({ 
         error: 'Sistem modelleri yüklenemedi. Lütfen sunucuyu yeniden başlatın.',
         debug: {
            project: !!client.project,
            post: !!client.post,
            service: !!client.service,
            message: !!client.message,
            activity: !!client.activity
         }
       }, { status: 500 });
    }
    
    // Get counts
    const [projectCount, postCount, serviceCount, messageCount] = await Promise.all([
      client.project.count().catch(() => 0),
      client.post.count().catch(() => 0),
      client.service.count().catch(() => 0),
      client.message.count({ where: { status: 'UNREAD' } }).catch(() => 0)
    ]);

    // Get latest activities
    const activities = await client.activity.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' }
    }).catch(() => []);

    // Get latest messages
    const latestMessages = await client.message.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' }
    }).catch(() => []);

    return NextResponse.json({
      stats: {
        projects: projectCount,
        posts: postCount,
        services: serviceCount,
        unreadMessages: messageCount
      },
      activities,
      latestMessages
    });
  } catch (error) {
    console.error("Stats API error:", error);
    return NextResponse.json({ error: 'İstatistikler yüklenemedi' }, { status: 500 });
  }
}
