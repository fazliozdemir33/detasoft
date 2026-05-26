import MersinWebTasarimPage from '@/components/MersinWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Mersin Web Tasarım & Yazılım Ajansı | DetaSoft";
  const description = "Mersin web tasarım, kurumsal web sitesi, e-ticaret sistemleri ve SEO uzmanı hizmetleri. Mersin'deki işletmenizi %100 SEO uyumlu sitelerle zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "mersin web tasarım, mersin web yazılım, mersin kurumsal web tasarım, mersin e-ticaret sitesi, mersin seo uzmanı, mersin dijital ajans, mersin yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/mersin-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Mersin Web Tasarım Ajansı",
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
      canonical: "https://detasoft.com.tr/mersin-web-tasarim",
    },
  };
}

export default async function MersinWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Mersin page data fetch error:", error);
  }

  return (
    <main>
      <MersinWebTasarimPage initialProjects={projects} />
    </main>
  );
}
