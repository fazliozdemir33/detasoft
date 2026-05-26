import { getAllPosts } from '@/lib/blog';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { tr } from 'date-fns/locale';

export const metadata: Metadata = {
  title: "Insights | DetaSoft Dijital Evrim İçgörüleri",
  description: "Modern web mimarisi, minimalist tasarım ve dijital ürünlerin geleceğine derinlemesine bakış.",
  alternates: {
    canonical: '/blog',
  }
};

export const revalidate = 0;


export default async function BlogListing() {
  const posts = await getAllPosts();

  return (
    <div className="noise min-h-screen bg-[#fafafa] selection:bg-accent selection:text-white pt-40 pb-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="mb-24">
          <span className="text-[10px] font-black tracking-[0.8em] text-accent uppercase mb-8 block">TEKNOLOJİ VE İNOVASYON</span>
          <h1 className="text-[10vw] md:text-[8vw] font-black uppercase tracking-tighter leading-[1.2] mb-12">
            DetaSoft <span className="text-accent italic font-serif">INSIGHTS.</span>
          </h1>
          <p className="text-xl md:text-2xl text-secondary max-w-2xl font-medium leading-tight">
            Yazılım dünyasından güncel ipuçları, yüksek performanslı backend stratejileri ve modern tasarım trendlerini paylaşıyoruz.
          </p>
        </div>

        {/* Featured Post / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {posts.map((post, idx) => (
            <Link 
              key={post.slug} 
              href={`/blog/${post.slug}`}
              className="group relative flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl mb-8">
                <Image 
                  src={`${post.image}?auto=format&fit=crop&q=80&w=1200`} 
                  alt={post.title} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest text-accent">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="flex flex-col flex-grow">
                <div className="flex items-center gap-6 mb-4 text-[10px] font-black text-secondary tracking-widest uppercase">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-3 h-3" /> {format(parseISO(post.date), 'dd MMMM yyyy', { locale: tr })}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="w-3 h-3" /> {post.readTime?.replace('min read', 'dakika okuma').replace('min', 'dk')}
                  </span>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-6 group-hover:text-accent transition-colors">
                  {post.title}
                </h2>
                
                <p className="text-lg text-secondary font-medium leading-snug mb-8 line-clamp-2">
                  {post.excerpt}
                </p>

                <div className="mt-auto flex items-center gap-4 text-[10px] font-black uppercase tracking-widest group-hover:gap-8 transition-all">
                  YAZININ DEVAMI <ArrowRight className="w-4 h-4 text-accent" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="py-40 text-center">
            <p className="text-xl font-medium text-secondary">Arşivde herhangi bir yazı bulunamadı.</p>
          </div>
        )}
      </div>
    </div>
  );
}
