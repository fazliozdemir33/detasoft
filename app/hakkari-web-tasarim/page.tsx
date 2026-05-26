import HakkariWebTasarimPage from '@/components/HakkariWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "Hakkari Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "Hakkari web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. Hakkari'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "hakkari web tasarım, hakkari mobil uygulama, hakkari kurumsal web tasarım, hakkari mobil uygulama ajansı, hakkari e-ticaret sitesi, hakkari seo uzmanı, hakkari yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/hakkari-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "Hakkari Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/hakkari-web-tasarim",
    },
  };
}

export default async function HakkariWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("Hakkari page data fetch error:", error);
  }

  return (
    <main>
      <HakkariWebTasarimPage initialProjects={projects} />
    </main>
  );
}
