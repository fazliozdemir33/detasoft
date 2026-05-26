import IzmirWebTasarimPage from '@/components/IzmirWebTasarimPage';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  const siteTitle = "DetaSoft";
  const title = "İzmir Web Tasarım & Mobil Uygulama Ajansı | DetaSoft";
  const description = "İzmir web tasarım, özel mobil uygulama (iOS/Android), kurumsal web sitesi ve e-ticaret hizmetleri. İzmir'deki işletmenizi %100 SEO uyumlu uygulamalarla zirveye taşıyoruz.";
  
  return {
    title: title,
    description: description,
    keywords: "izmir web tasarım, izmir mobil uygulama, izmir kurumsal web tasarım, izmir mobil uygulama ajansı, izmir e-ticaret sitesi, izmir seo uzmanı, izmir yazılım firmaları",
    openGraph: {
      title: title,
      description: description,
      url: "https://detasoft.com.tr/izmir-web-tasarim",
      siteName: siteTitle,
      images: [
        {
          url: "/nobgblack.png",
          width: 1200,
          height: 630,
          alt: "İzmir Web Tasarım ve Mobil Uygulama Ajansı",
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
      canonical: "https://detasoft.com.tr/izmir-web-tasarim",
    },
  };
}

export default async function IzmirWebTasarim() {
  let projects = [];
  
  try {
    if (prisma && (prisma as any).project) {
      projects = await (prisma as any).project.findMany({
        orderBy: { order: 'asc' },
        take: 6
      });
    }
  } catch (error) {
    console.error("İzmir page data fetch error:", error);
  }

  return (
    <main>
      <IzmirWebTasarimPage initialProjects={projects} />
    </main>
  );
}
