import ErzincanWebTasarimPage from '@/components/ErzincanWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Erzincan Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Erzincan web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Erzincan'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "erzincan web tasarım, erzincan mobil uygulama, erzincan kurumsal web tasarım, erzincan mobil uygulama ajansı, erzincan e-ticaret sitesi, erzincan seo uzmanı, erzincan yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/erzincan-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Erzincan Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/erzincan-web-tasarim",
    },
  };
}

export default async function ErzincanWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Erzincan page data fetch error:", error);
  }

  return (
    <main>
      <ErzincanWebTasarimPage initialProjects={projects} />
    </main>
  );
}
