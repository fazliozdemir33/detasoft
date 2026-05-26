import { prisma } from './prisma';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'content/blog');

export interface BlogPost {
  id?: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  image: string;
  content: string;
  readTime: string;
  published?: boolean;
}

export async function getAllPosts(): Promise<BlogPost[]> {
  try {
    // 1. Try to fetch from MySQL with a fast timeout check
    const dbPosts = await Promise.race([
      prisma.post.findMany({
        where: { published: true },
        orderBy: { createdAt: 'desc' }
      }),
      new Promise((_, reject) => setTimeout(() => reject(new Error('DB_TIMEOUT')), 5000))
    ]) as any[];

    if (dbPosts && dbPosts.length > 0) {
      return dbPosts.map(p => ({
        ...p,
        slug: p.slug || p.id, // Fallback to ID if slug is empty
        date: p.createdAt.toISOString(),
      })) as BlogPost[];
    }
  } catch (error) {
    console.warn("MySQL Fetching skipped or failed, falling back to files.");
  }

  // 2. Fallback to File-based MDX (Original logic)
  if (!fs.existsSync(postsDirectory)) {
    fs.mkdirSync(postsDirectory, { recursive: true });
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.mdx') || fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, '').replace(/\.md$/, '');
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        slug,
        content,
        title: data.title,
        date: data.date,
        excerpt: data.excerpt,
        category: data.category || 'Technology',
        image: data.image || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa',
        readTime: data.readTime || '5 min read',
      } as BlogPost;
    });

  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    // 1. Try MySQL (check slug first, then ID as fallback)
    const dbPost = await prisma.post.findFirst({
      where: {
        OR: [
          { slug: slug },
          { id: slug }
        ]
      }
    });

    if (dbPost) {
      return {
        ...dbPost,
        date: dbPost.createdAt.toISOString(),
      } as BlogPost;
    }
  } catch (error) {
    console.error("MySQL Fetch Error:", error);
  }

  // 2. Try File
  try {
    const fullPath = path.join(postsDirectory, `${slug}.mdx`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      slug,
      content,
      title: data.title,
      date: data.date,
      excerpt: data.excerpt,
      category: data.category || 'Technology',
      image: data.image || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa',
      readTime: data.readTime || '5 min read',
    } as BlogPost;
  } catch (e) {
    return null;
  }
}
