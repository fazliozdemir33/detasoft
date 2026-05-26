import KirikkaleWebTasarimPage from '@/components/KirikkaleWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Kırıkkale Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Kırıkkale web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Kırıkkale'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "kirikkale web tasarım, kirikkale mobil uygulama, kirikkale kurumsal web tasarım, kirikkale mobil uygulama ajansı, kirikkale e-ticaret sitesi, kirikkale seo uzmanı, kirikkale yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/kirikkale-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Kırıkkale Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/kirikkale-web-tasarim",
    },
  };
}

export default async function KirikkaleWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Kırıkkale page data fetch error:", error);
  }

  return (
    <main>
      <KirikkaleWebTasarimPage initialProjects={projects} />
    </main>
  );
}
