import IgdirWebTasarimPage from '@/components/IgdirWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Iğdır Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Iğdır web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Iğdır'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "igdir web tasarım, igdir mobil uygulama, igdir kurumsal web tasarım, igdir mobil uygulama ajansı, igdir e-ticaret sitesi, igdir seo uzmanı, igdir yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/igdir-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Iğdır Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/igdir-web-tasarim",
    },
  };
}

export default async function IgdirWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Iğdır page data fetch error:", error);
  }

  return (
    <main>
      <IgdirWebTasarimPage initialProjects={projects} />
    </main>
  );
}
