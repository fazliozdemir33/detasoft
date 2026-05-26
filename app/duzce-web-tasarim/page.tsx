import DuzceWebTasarimPage from '@/components/DuzceWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Düzce Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Düzce web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Düzce'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "duzce web tasarım, duzce mobil uygulama, duzce kurumsal web tasarım, duzce mobil uygulama ajansı, duzce e-ticaret sitesi, duzce seo uzmanı, duzce yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/duzce-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Düzce Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/duzce-web-tasarim",
    },
  };
}

export default async function DuzceWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Düzce page data fetch error:", error);
  }

  return (
    <main>
      <DuzceWebTasarimPage initialProjects={projects} />
    </main>
  );
}
