import KilisWebTasarimPage from '@/components/KilisWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Kilis Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Kilis web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Kilis'teki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "kilis web tasarım, kilis mobil uygulama, kilis kurumsal web tasarım, kilis mobil uygulama ajansı, kilis e-ticaret sitesi, kilis seo uzmanı, kilis yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/kilis-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Kilis Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/kilis-web-tasarim",
    },
  };
}

export default async function KilisWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Kilis page data fetch error:", error);
  }

  return (
    <main>
      <KilisWebTasarimPage initialProjects={projects} />
    </main>
  );
}
