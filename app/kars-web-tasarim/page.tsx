import KarsWebTasarimPage from '@/components/KarsWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Kars Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Kars web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Kars'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "kars web tasarım, kars mobil uygulama, kars kurumsal web tasarım, kars mobil uygulama ajansı, kars e-ticaret sitesi, kars seo uzmanı, kars yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/kars-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Kars Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/kars-web-tasarim",
    },
  };
}

export default async function KarsWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Kars page data fetch error:", error);
  }

  return (
    <main>
      <KarsWebTasarimPage initialProjects={projects} />
    </main>
  );
}
