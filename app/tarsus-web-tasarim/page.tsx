import TarsusWebTasarimPage from '@/components/TarsusWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Tarsus Web Tasarım & Yazılım Ajansı | DetaSoft";
  const description = "Tarsus web tasarım, kurumsal web sitesi, e-ticaret sistemleri ve SEO uzmanı hizmetleri. Tarsus'taki işletmenizi %100 SEO uyumlu sitelerle zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "tarsus web tasarım, tarsus web yazılım, tarsus kurumsal web tasarım, tarsus e-ticaret sitesi, tarsus seo uzmanı, tarsus dijital ajans, mersin tarsus web tasarım, tarsus yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/tarsus-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Tarsus Web Tasarım Ajansı",
        },
      ],
      locale: "tr_TR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: description,
      images: ["/nobgblack.png"],
    },
    alternates: {
      canonical: "https://detasoft.com.tr/tarsus-web-tasarim",
    },
  };
}

export default async function TarsusWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Tarsus page data fetch error:", error);
  }

  return (
    <main>
      <TarsusWebTasarimPage initialProjects={projects} />
    </main>
  );
}
