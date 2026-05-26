import NigdeWebTasarimPage from '@/components/NigdeWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Niğde Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Niğde web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Niğde'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "nigde web tasarım, nigde mobil uygulama, nigde kurumsal web tasarım, nigde mobil uygulama ajansı, nigde e-ticaret sitesi, nigde seo uzmanı, nigde yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/nigde-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Niğde Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/nigde-web-tasarim",
    },
  };
}

export default async function NigdeWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Niğde page data fetch error:", error);
  }

  return (
    <main>
      <NigdeWebTasarimPage initialProjects={projects} />
    </main>
  );
}
