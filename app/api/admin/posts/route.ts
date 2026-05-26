  import { NextResponse } from 'next/server';
  import { prisma } from '@/lib/prisma';
  // import { getServerSession } from 'next-auth'; // Future auth

export async function GET() {
  try {
    const posts = await Promise.race([
      prisma.post.findMany({
        orderBy: { createdAt: 'desc' }
      }),
      new Promise((_, reject) => setTimeout(() => reject(new Error('TIMEOUT')), 5000))
    ]);
    return NextResponse.json(posts);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Database connection failed', posts: [] }, { status: 500 });
  }
}

function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')     // Space to -
    .replace(/[^\w-]+/g, '')  // Remove non-word chars
    .replace(/--+/g, '-');    // Multiple - to single -
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    let { title, slug, excerpt, content, category, image, readTime } = body;

    if (!slug || slug.trim() === '') {
      slug = slugify(title);
    }

    const post = await prisma.post.create({
      data: {
        title,
        slug,
        excerpt,
        content,
        category,
        image,
        readTime,
        published: true
      }
    });

    // Log activity
    await (prisma as any).activity.create({
      data: {
        action: `Yeni blog yazısı yayınlandı: ${title}`,
        type: 'POST'
      }
    }).catch(() => null);

    return NextResponse.json(post);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
  }
}
