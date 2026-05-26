import MalatyaWebTasarimPage from '@/components/MalatyaWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Malatya Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Malatya web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Malatya'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "malatya web tasarım, malatya mobil uygulama, malatya kurumsal web tasarım, malatya mobil uygulama ajansı, malatya e-ticaret sitesi, malatya seo uzmanı, malatya yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/malatya-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Malatya Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/malatya-web-tasarim",
    },
  };
}

export default async function MalatyaWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Malatya page data fetch error:", error);
  }

  return (
    <main>
      <MalatyaWebTasarimPage initialProjects={projects} />
    </main>
  );
}
