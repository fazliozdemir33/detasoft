import MusWebTasarimPage from '@/components/MusWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Muş Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Muş web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Muş'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "mus web tasarım, mus mobil uygulama, mus kurumsal web tasarım, mus mobil uygulama ajansı, mus e-ticaret sitesi, mus seo uzmanı, mus yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/mus-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Muş Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/mus-web-tasarim",
    },
  };
}

export default async function MusWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Muş page data fetch error:", error);
  }

  return (
    <main>
      <MusWebTasarimPage initialProjects={projects} />
    </main>
  );
}
