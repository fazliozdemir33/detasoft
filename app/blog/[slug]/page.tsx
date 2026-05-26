import { getPostBySlug, getAllPosts } from '@/lib/blog';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { format, parseISO } from 'date-fns';
import { tr } from 'date-fns/locale';
import { ArrowLeft, Calendar, Clock, Share2, ArrowUpRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import Magnetic from '@/components/Magnetic';
import ShareButtons from '@/components/ShareButtons';
import rehypeRaw from 'rehype-raw';

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};

  return {
    title: `${post.title} | DetaSoft Journal`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export const revalidate = 0;

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="noise min-h-screen bg-[#fafafa] selection:bg-accent selection:text-white pt-32 md:pt-48 pb-40">
      <div className="max-w-[1000px] mx-auto px-6">
        
        {/* Back Link */}
        <Link href="/blog" className="group flex items-center gap-4 text-[10px] font-black uppercase tracking-widest mb-16 hover:text-accent transition-colors">
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-2" /> GÜNLÜĞE DÖN
        </Link>

        {/* Post Header */}
        <header className="mb-20">
          <div className="flex items-center gap-6 mb-8 text-[10px] font-black text-accent tracking-widest uppercase">
            <span className="px-4 py-2 bg-accent/10 rounded-full">{post.category}</span>
            <span className="flex items-center gap-2 text-black/40"><Calendar className="w-3 h-3" /> {format(parseISO(post.date), 'dd MMMM yyyy', { locale: tr })}</span>
            <span className="flex items-center gap-2 text-black/40"><Clock className="w-3 h-3" /> {post.readTime?.replace('min read', 'dakika okuma').replace('min', 'dk')}</span>
          </div>

          <h1 className="text-4xl md:text-[6vw] font-black uppercase tracking-tighter leading-[1.1] mb-12 py-2">
            {post.title}
          </h1>
          
          <p className="text-xl md:text-2xl text-secondary font-medium leading-tight">
            {post.excerpt}
          </p>
        </header>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-[2.5rem] overflow-hidden mb-24 shadow-2xl">
          <Image 
            src={`${post.image}?auto=format&fit=crop&q=90&w=2000`} 
            alt={post.title} 
            fill 
            priority
            className="object-cover"
          />
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-12 gap-12">
          
          {/* Sidebar / Info */}
          <aside className="col-span-12 md:col-span-3 hidden md:block">
            <div className="sticky top-40 space-y-12">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-black/30 block mb-4">YAZAR</span>
                <p className="font-black text-sm uppercase">DetaSoft Editoryal</p>
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-black/30 block mb-4">PAYLAŞ</span>
                <ShareButtons title={post.title} slug={post.slug} />
              </div>
            </div>
          </aside>

          {/* Main Body */}
          <div className="col-span-12 md:col-span-9 prose prose-xl prose-black max-w-none prose-headings:font-black prose-headings:uppercase prose-headings:tracking-tighter prose-headings:leading-none prose-p:text-secondary prose-p:font-medium prose-blockquote:border-l-accent prose-blockquote:bg-accent/5 prose-blockquote:p-8 prose-blockquote:rounded-2xl prose-blockquote:not-italic prose-strong:font-black">
            <ReactMarkdown rehypePlugins={[rehypeRaw]}>
              {post.content}
            </ReactMarkdown>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-40 pt-20 border-t border-black/10 flex flex-col md:flex-row justify-between items-center gap-12">
           <div className="text-center md:text-left">
             <h4 className="text-[10px] font-black uppercase tracking-widest text-black/30 mb-4">GELİŞİME HAZIR MISINIZ?</h4>
             <p className="text-2xl font-black uppercase tracking-tighter">Projeniz seçkin bir mühendisliği hak ediyor.</p>
           </div>
           <Magnetic strength={0.2}>
             <Link href="/contact">
               <button className="px-12 py-6 bg-accent text-white rounded-full font-black uppercase tracking-widest flex items-center gap-4 hover:bg-black transition-all">
                  İletişimi Başlat <ArrowUpRight className="w-6 h-6" />
               </button>
             </Link>
           </Magnetic>
        </div>

      </div>
    </article>
  );
}
